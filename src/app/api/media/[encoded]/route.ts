import { NextRequest, NextResponse } from "next/server";

const API_BASE_URL = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";
const FETCH_TIMEOUT_MS = 30_000;

function getAllowedOrigins(): string[] {
  const apiOrigin = new URL(API_BASE_URL).origin;
  const url = new URL(apiOrigin);
  const loopbackAlias =
    url.hostname === "127.0.0.1"
      ? "localhost"
      : url.hostname === "localhost"
        ? "127.0.0.1"
        : null;

  if (!loopbackAlias) {
    return [apiOrigin];
  }

  const aliasUrl = new URL(apiOrigin);
  aliasUrl.hostname = loopbackAlias;

  return [apiOrigin, aliasUrl.origin];
}

type RouteContext = {
  params: Promise<{
    encoded: string;
  }>;
};

async function proxyMedia(requestMethod: "GET" | "HEAD", context: RouteContext) {
  const { encoded } = await context.params;

  if (!encoded) {
    return NextResponse.json({ message: "Missing media url." }, { status: 400 });
  }

  let targetUrl: URL;

  try {
    targetUrl = new URL(decodeURIComponent(encoded));
  } catch {
    return NextResponse.json({ message: "Invalid media url." }, { status: 400 });
  }

  if (!getAllowedOrigins().includes(targetUrl.origin) || !targetUrl.pathname.startsWith("/storage/")) {
    return NextResponse.json({ message: "Media url is not allowed." }, { status: 403 });
  }

  let upstream: Response;

  try {
    upstream = await fetch(targetUrl, {
      method: requestMethod,
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      next: {
        revalidate: 3600,
      },
    });
  } catch {
    return NextResponse.json({ message: "Unable to fetch media." }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    return NextResponse.json({ message: "Unable to fetch media." }, { status: upstream.status || 502 });
  }

  const upstreamContentType = upstream.headers.get("content-type") ?? "";
  const normalizedContentType = upstreamContentType.toLowerCase();
  const isAllowedContentType =
    normalizedContentType.startsWith("image/") ||
    normalizedContentType.startsWith("video/") ||
    normalizedContentType === "application/octet-stream";

  if (!isAllowedContentType) {
    return NextResponse.json({ message: "Media content type is not allowed." }, { status: 415 });
  }

  const headers = new Headers();
  const contentType = upstream.headers.get("content-type");
  const contentLength = upstream.headers.get("content-length");
  const eTag = upstream.headers.get("etag");
  const lastModified = upstream.headers.get("last-modified");

  if (contentType) headers.set("Content-Type", contentType);
  if (contentLength) headers.set("Content-Length", contentLength);
  if (eTag) headers.set("ETag", eTag);
  if (lastModified) headers.set("Last-Modified", lastModified);

  headers.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
  headers.set("Content-Disposition", "inline");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "no-referrer");
  headers.set("Cross-Origin-Resource-Policy", "same-origin");
  headers.set("Content-Security-Policy", "default-src 'none'; img-src 'self'; media-src 'self'; sandbox");

  return new NextResponse(requestMethod === "HEAD" ? null : upstream.body, {
    status: 200,
    headers,
  });
}

export function GET(_request: NextRequest, context: RouteContext) {
  return proxyMedia("GET", context);
}

export function HEAD(_request: NextRequest, context: RouteContext) {
  return proxyMedia("HEAD", context);
}
