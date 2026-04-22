import { locales, type Locale } from "@/lib/i18n";

export const PPDB_EXTERNAL_URL = "https://ppdb.sekolahicm.sch.id/";

export const SITE_ROUTES = [
  "",
  "/profil-sekolah",
  "/informasi",
  "/program-unggulan",
  "/profil-alumni",
  "/spmb",
  "/e-saran",
] as const;

export function getSiteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
}

export function buildSiteUrl(pathname = "/"): string {
  const origin = getSiteOrigin();
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  return `${origin}${normalizedPath === "/" ? "" : normalizedPath}`;
}

export function buildLocalizedPath(locale: Locale, pathname = "/"): string {
  const normalizedPath = pathname === "/" ? "" : pathname.replace(/\/+$/, "");

  return `/${locale}${normalizedPath}`;
}

export function getLocalizedAlternates(pathname = "/"): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, buildSiteUrl(buildLocalizedPath(locale, pathname))]),
  ) as Record<Locale, string>;
}
