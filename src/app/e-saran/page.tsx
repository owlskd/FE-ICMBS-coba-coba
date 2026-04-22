import type { Metadata } from "next";
import styles from "./page.module.css";
import { ESuggestionPanel } from "@/components/e-suggestion-panel";
import { getSiteDictionary } from "@/dictionaries/site";
import { Section } from "@/components/section";
import { getSchoolProfilePageDataSafe } from "@/lib/api";
import { toExcerpt } from "@/lib/content";
import { resolveLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";
import { PPDB_EXTERNAL_URL } from "@/lib/site";
import { sanitizeEmailAddress, sanitizePhoneNumber } from "@/lib/urls";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

export default async function ESaranPage({
  params,
}: {
  params?: Promise<{ lang?: string }>;
}) {
  const cx = (...classNames: Array<string | false | null | undefined>) => classNames.filter(Boolean).join(" ");
  const langParam = (await params)?.lang;
  const locale: Locale = resolveLocale(langParam);
  const copy = getSiteDictionary(locale).eSuggestion;
  const { profile } = await getSchoolProfilePageDataSafe(undefined, locale);
  const socialEntries = Object.entries(profile.social_media ?? {}).filter(([, value]) => Boolean(value)).slice(0, 2);
  const safeEmail = sanitizeEmailAddress(profile.email) ?? "info@sekolah.sch.id";
  const safePhone = sanitizePhoneNumber(profile.phone);
  const contactCards = [
    {
      title: locale === "en" ? "Address" : "Alamat",
      body: [profile.address || (locale === "en" ? "School address is not available yet." : "Alamat sekolah belum tersedia.")],
    },
    {
      title: locale === "en" ? "Phone" : "Telepon",
      body: [profile.phone || (locale === "en" ? "Phone number is not available yet." : "Nomor telepon belum tersedia.")],
      actionHref: safePhone ? `tel:${safePhone}` : undefined,
      actionLabel: safePhone ? (locale === "en" ? "Call" : "Telepon") : undefined,
    },
    {
      title: "Email",
      body: [safeEmail, ...socialEntries.map(([key, value]) => `${key}: ${value}`)],
      actionHref: `mailto:${safeEmail}`,
      actionLabel: locale === "en" ? "Send Email" : "Kirim Email",
    },
    {
      title: locale === "en" ? "Operating Hours" : "Jam Operasional",
      body:
        locale === "en"
          ? ["Monday - Friday: 07.00 - 16.00", "Saturday: 07.00 - 12.00"]
          : ["Senin - Jumat: 07.00 - 16.00", "Sabtu: 07.00 - 12.00"],
    },
  ];

  return (
    <>
      <section className={cx("section", styles.hero)}>
        <div className={cx("container", styles.heroGrid)}>
          <div className={styles.heroCopy}>
            <p className="hero-kicker">{copy.eyebrow}</p>
            <h1 className={styles.heroTitle}>{copy.title}</h1>
            <p className={styles.heroDescription}>{toExcerpt(profile.principal_greeting ?? profile.history, 220, copy.description)}</p>
            <div className={styles.statGrid}>
              <article className={styles.statCard}>
                <strong>{socialEntries.length || 1}</strong>
                <span>{locale === "en" ? "Contact channels" : "Kanal kontak"}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{safePhone ? "1" : "0"}</strong>
                <span>{locale === "en" ? "Direct phone line" : "Jalur telepon langsung"}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{safeEmail ? "1" : "0"}</strong>
                <span>{locale === "en" ? "Email destination" : "Tujuan email"}</span>
              </article>
              <article className={styles.statCard}>
                <strong>4</strong>
                <span>{locale === "en" ? "Static feedback categories" : "Kategori saran statis"}</span>
              </article>
            </div>
          </div>

          <div className={styles.heroStack}>
            <article className={styles.highlightCard}>
              <p className="pill">{copy.formTitle}</p>
              <h2>{profile.school_name}</h2>
              <p>{toExcerpt(profile.address, 180, copy.formDescription)}</p>
            </article>
            <article className={styles.highlightCard}>
              <p className="pill">{copy.quickTitle}</p>
              <h2>{profile.phone || safeEmail}</h2>
              <p>{socialEntries.length ? socialEntries.map(([key, value]) => `${key}: ${value}`).join(" | ") : copy.quickDescription}</p>
            </article>
          </div>
        </div>
      </section>

      <Section eyebrow={copy.eyebrow} title={copy.title} description={copy.description}>
        <ESuggestionPanel
          locale={locale}
          safeEmail={safeEmail}
          safePhone={safePhone}
          ppdbUrl={PPDB_EXTERNAL_URL}
          contacts={contactCards}
        />
      </Section>
    </>
  );
}

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params)?.lang);
  const { profile } = await getSchoolProfilePageDataSafe(undefined, locale, METADATA_FETCH_BEHAVIOR);

  return buildPageMetadata({
    locale,
    pathname: "/e-saran",
    title: "E-Saran",
    description: toExcerpt(
      profile.principal_greeting ?? profile.history ?? profile.address,
      160,
      "Kanal saran dan kontak sekolah.",
    ),
    image: profile.logo ?? profile.campus_image,
    keywords: ["e-saran", "kontak sekolah", "masukan sekolah"],
  });
}
