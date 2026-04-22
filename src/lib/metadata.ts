import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { resolveMediaUrl } from "@/lib/media";
import { buildLocalizedPath, getLocalizedAlternates } from "@/lib/site";

type MetadataInput = {
  locale: Locale;
  pathname?: string;
  title: string;
  description: string;
  image?: string | null;
  keywords?: string[];
};

export function buildPageMetadata({
  locale,
  pathname = "/",
  title,
  description,
  image,
  keywords,
}: MetadataInput): Metadata {
  const safeImage = resolveMediaUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical: buildLocalizedPath(locale, pathname),
      languages: getLocalizedAlternates(pathname),
    },
    openGraph: {
      title,
      description,
      url: buildLocalizedPath(locale, pathname),
      type: "website",
      locale: locale === "en" ? "en_US" : "id_ID",
      images: safeImage ? [{ url: safeImage, alt: title }] : undefined,
    },
    twitter: {
      card: safeImage ? "summary_large_image" : "summary",
      title,
      description,
      images: safeImage ? [safeImage] : undefined,
    },
    keywords,
  };
}
