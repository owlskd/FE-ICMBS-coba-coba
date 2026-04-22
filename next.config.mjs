import path from "node:path";
import { fileURLToPath } from "node:url";

const apiUrl = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";
const mediaOrigin = new URL(apiUrl).origin;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === "production";

function buildMediaPattern(origin) {
  const url = new URL(origin);

  return {
    protocol: url.protocol.replace(":", ""),
    hostname: url.hostname,
    port: url.port,
    pathname: "/storage/**",
  };
}

const remotePatterns = [buildMediaPattern(mediaOrigin)];

if (!isProd) {
  const mediaUrl = new URL(mediaOrigin);
  const loopbackAlias =
    mediaUrl.hostname === "127.0.0.1"
      ? "localhost"
      : mediaUrl.hostname === "localhost"
        ? "127.0.0.1"
        : null;

  if (loopbackAlias) {
    const aliasUrl = new URL(mediaOrigin);
    aliasUrl.hostname = loopbackAlias;
    remotePatterns.push(buildMediaPattern(aliasUrl.toString()));
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    localPatterns: [
      {
        pathname: "/api/media/**",
      },
      {
        pathname: "/icmbs.webp",
      },
    ],
    remotePatterns,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "off" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
          { key: "Origin-Agent-Cluster", value: "?1" },
          ...(isProd
            ? [
                {
                  key: "Strict-Transport-Security",
                  value: "max-age=31536000; includeSubDomains",
                },
              ]
            : []),
        ],
      },
    ];
  },
};

export default nextConfig;
