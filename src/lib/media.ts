import { sanitizeExternalUrl } from "@/lib/urls";

const FALLBACK_IMAGES = {
  hero: "/defaults/hero.svg",
  program: "/defaults/program.svg",
  alumni: "/defaults/alumni.svg",
  news: "/defaults/news.svg",
  facility: "/defaults/facility.svg",
  gallery: "/defaults/gallery.svg",
  campus: "/defaults/campus.svg",
  principal: "/defaults/principal.svg",
  video: "/defaults/video.svg",
} as const;

export type FallbackImageKind = keyof typeof FALLBACK_IMAGES;

function isSafeRelativeUrl(value: string): boolean {
  return value.startsWith("/");
}

function shouldProxyMediaUrl(value: string): boolean {
  try {
    const url = new URL(value);

    return /^https?:$/.test(url.protocol) && url.pathname.startsWith("/storage/");
  } catch {
    return false;
  }
}

export function resolveImageUrl(value: string | null | undefined, kind: FallbackImageKind): string {
  if (!value) {
    return FALLBACK_IMAGES[kind];
  }

  const normalizedValue = value.trim();

  if (isSafeRelativeUrl(normalizedValue)) {
    return normalizedValue;
  }

  if (shouldProxyMediaUrl(normalizedValue)) {
    return `/api/media/${encodeURIComponent(normalizedValue)}`;
  }

  return sanitizeExternalUrl(normalizedValue) ?? FALLBACK_IMAGES[kind];
}

export function resolveMediaUrl(value: string | null | undefined): string | undefined {
  if (!value) {
    return undefined;
  }

  const normalizedValue = value.trim();

  if (isSafeRelativeUrl(normalizedValue)) {
    return normalizedValue;
  }

  if (shouldProxyMediaUrl(normalizedValue)) {
    return `/api/media/${encodeURIComponent(normalizedValue)}`;
  }

  return sanitizeExternalUrl(normalizedValue);
}

export function toVideoEmbedUrl(value: string | null | undefined): string | null {
  const safeUrl = resolveMediaUrl(value);

  if (!safeUrl) return null;

  try {
    const url = new URL(safeUrl, "http://localhost");
    const hostname = url.hostname.replace(/^www\./, "");

    if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      const id = url.searchParams.get("v");

      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

    if (hostname === "youtu.be") {
      const id = url.pathname.replace(/^\/+/, "");

      return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }

  } catch {
    return null;
  }

  return null;
}
