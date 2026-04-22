import type { MetadataRoute } from "next";
import { locales, type Locale } from "@/lib/i18n";
import { buildLocalizedPath, buildSiteUrl, SITE_ROUTES } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    SITE_ROUTES.map((route) => ({
      url: buildSiteUrl(buildLocalizedPath(locale as Locale, route)),
      lastModified,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alternateLocale) => [
            alternateLocale,
            buildSiteUrl(buildLocalizedPath(alternateLocale, route)),
          ]),
        ),
      },
    })),
  );
}
