import type { Metadata } from "next";
import { headers } from "next/headers";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button";
import { getSchoolProfilePageDataSafe } from "@/lib/api";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  if (!isLocale(lang)) {
    return {};
  }

  const locale = lang as Locale;
  const { profile } = await getSchoolProfilePageDataSafe(undefined, locale, METADATA_FETCH_BEHAVIOR);

  return buildPageMetadata({
    locale,
    title: profile.school_name || "SMA ICMBS",
    description:
      profile.principal_excerpt?.trim() ||
      profile.vision?.trim() ||
      profile.history?.trim() ||
      "Frontend Next.js tersinkron dengan backend Laravel sekolah.",
    image: profile.logo ?? profile.campus_image ?? profile.principal_photo,
    keywords: [profile.school_name || "SMA ICMBS", "school", "education"],
  });
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  await connection();
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const { profile } = await getSchoolProfilePageDataSafe(undefined, lang as Locale);

  return (
    <div data-locale={lang} data-nonce={nonce}>
      <SiteHeader lang={lang as Locale} />
      <main>{children}</main>
      <SiteFooter lang={lang as Locale} />
      <WhatsAppFloatingButton phone={profile.phone} lang={lang as Locale} />
    </div>
  );
}
