import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import styles from "./page.module.css";
import { getSiteDictionary } from "@/dictionaries/site";
import { Section } from "@/components/section";
import { getAlumniPageDataSafe } from "@/lib/api";
import { toExcerpt, uniqueNonEmpty } from "@/lib/content";
import { resolveLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";
import { resolveImageUrl } from "@/lib/media";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

function getYearRange(years: number[]): string {
  if (!years.length) return "-";

  const sorted = [...years].sort((a, b) => a - b);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];

  return first === last ? String(first) : `${first} - ${last}`;
}

const alumniSectionLinks = [
  { id: "daftar-alumni", labelId: "Daftar Alumni" as const, labelEn: "Alumni List" as const },
  { id: "studi-lanjut", labelId: "Studi Lanjut" as const, labelEn: "Further Study" as const },
  { id: "karier-alumni", labelId: "Karier" as const, labelEn: "Career" as const },
  { id: "testimoni-alumni", labelId: "Testimoni" as const, labelEn: "Testimonials" as const },
];

export default async function AlumniPage({
  searchParams,
  params,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
  params?: Promise<{ lang?: string }>;
}) {
  const cx = (...classNames: Array<string | false | null | undefined>) => classNames.filter(Boolean).join(" ");
  const previewToken = (await searchParams)?.previewToken;
  const langParam = (await params)?.lang;
  const locale: Locale = resolveLocale(langParam);
  const copy = getSiteDictionary(locale).alumni;
  const data = await getAlumniPageDataSafe(previewToken, locale);
  const alumni = data.alumni;
  const featuredAlumni = alumni[0] ?? null;
  const yearRange = getYearRange(alumni.map((item) => item.graduation_year));
  const universities = uniqueNonEmpty(alumni.map((item) => item.higher_education));
  const workplaces = uniqueNonEmpty(alumni.map((item) => item.company));
  const testimonials = alumni.filter((item) => item.testimonial);

  return (
    <>
      <section className={cx("section", styles.hero)}>
        <div className={cx("container", styles.heroGrid)}>
          <div className={styles.heroCopy}>
            <p className="hero-kicker">{copy.hero.kicker}</p>
            <h1 className={styles.heroTitle}>{featuredAlumni?.name ?? copy.hero.title}</h1>
            <p className={styles.heroDescription}>
              {toExcerpt(
                featuredAlumni?.achievement ?? featuredAlumni?.testimonial ?? featuredAlumni?.current_job,
                220,
                copy.hero.description,
              )}
            </p>
            <div className="hero-actions">
              <Link href="#daftar-alumni" className="button button-primary">
                {copy.hero.primaryCta}
              </Link>
              <Link href="#testimoni-alumni" className="button button-secondary">
                {copy.hero.secondaryCta}
              </Link>
            </div>
            <div className={styles.statGrid}>
              <article className={styles.statCard}>
                <strong>{alumni.length}</strong>
                <span>{copy.hero.stats.profiles}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{universities.length}</strong>
                <span>{copy.hero.stats.universities}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{workplaces.length}</strong>
                <span>{copy.hero.stats.workplaces}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{yearRange}</strong>
                <span>{copy.hero.stats.yearRange}</span>
              </article>
            </div>
          </div>

          <div className={styles.heroStack}>
            <article className={styles.highlightCard}>
              <p className="pill">{copy.hero.spotlightPill}</p>
              <h2>{featuredAlumni?.name ?? copy.hero.spotlightFallbackTitle}</h2>
              <p>
                {toExcerpt(
                  featuredAlumni?.achievement ?? featuredAlumni?.current_job,
                  180,
                  copy.hero.spotlightFallbackDescription,
                )}
              </p>
              <dl className={styles.detailList}>
                <div className={styles.detailListRow}>
                  <dt>{copy.hero.graduation}</dt>
                  <dd>{featuredAlumni ? featuredAlumni.graduation_year : "-"}</dd>
                </div>
                <div className={styles.detailListRow}>
                  <dt>{copy.hero.major}</dt>
                  <dd>{featuredAlumni?.major ?? "-"}</dd>
                </div>
                <div className={styles.detailListRow}>
                  <dt>{copy.hero.study}</dt>
                  <dd>{featuredAlumni?.higher_education ?? featuredAlumni?.company ?? "-"}</dd>
                </div>
              </dl>
            </article>

            <article className={styles.mediaCard}>
              <Image
                src={resolveImageUrl(featuredAlumni?.photo, "alumni")}
                alt={featuredAlumni?.name ?? copy.hero.spotlightFallbackTitle}
                fill
                className="cover"
              />
              <div className={styles.mediaOverlay}>
                <p className="promo-chip">{copy.hero.mediaChip}</p>
                <h2>{featuredAlumni?.name ?? copy.hero.mediaFallbackTitle}</h2>
                <p>{toExcerpt(featuredAlumni?.testimonial, 180, copy.hero.mediaFallbackDescription)}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="info-tabbar">
            {alumniSectionLinks.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="info-tab">
                {locale === "en" ? item.labelEn : item.labelId}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Section id="daftar-alumni" eyebrow={copy.list.eyebrow} title={copy.list.title} description={copy.list.description}>
        {alumni.length ? (
          <div className="grid cards-3">
            {alumni.map((item) => (
              <article key={item.id} className={styles.card}>
                <div className={cx("thumb", styles.thumb)}>
                  <Image src={resolveImageUrl(item.photo, "alumni")} alt={item.name} fill className="cover" />
                  <div className={styles.cardBadge}>
                    {copy.list.badgePrefix} {item.graduation_year}
                  </div>
                </div>
                <div className={styles.cardCopy}>
                  <h3>{item.name}</h3>
                  <p className={styles.cardMajor}>{item.major}</p>
                  <p>{toExcerpt(item.achievement ?? item.current_job, 160, copy.list.fallbackProfile)}</p>
                  <div className={styles.cardMeta}>
                    <span>{item.higher_education ?? "-"}</span>
                    <strong>{item.company ?? item.current_job ?? "-"}</strong>
                  </div>
                  {item.testimonial ? <blockquote>{toExcerpt(item.testimonial, 180)}</blockquote> : null}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState title={locale === "en" ? "No alumni profiles yet" : "Belum ada profil alumni"}>
            {locale === "en"
              ? "Published alumni profiles will appear here after they are managed from admin."
              : "Profil alumni yang dipublikasikan akan tampil di sini setelah dikelola dari admin."}
          </EmptyState>
        )}
      </Section>

      <Section id="studi-lanjut" eyebrow={copy.study.eyebrow} title={copy.study.title} description={copy.study.description}>
        <div className="grid cards-4">
          {universities.length ? (
            universities.map((university) => (
              <article key={university} className={cx("card", "centered-card", styles.miniCard)}>
                <span className="program-mark" />
                <h3>{university}</h3>
                <p>{copy.study.cardDescription}</p>
              </article>
            ))
          ) : (
            <EmptyState as="article" title={copy.study.emptyTitle}>
              {copy.study.emptyDescription}
            </EmptyState>
          )}
        </div>
      </Section>

      <Section id="karier-alumni" eyebrow={copy.career.eyebrow} title={copy.career.title} description={copy.career.description}>
        <div className={styles.workGrid}>
          {workplaces.length ? (
            workplaces.map((place) => (
              <article key={place} className={cx("card", styles.workCard)}>
                <p className="pill">{copy.career.pill}</p>
                <h3>{place}</h3>
                <p>{copy.career.cardDescription}</p>
              </article>
            ))
          ) : (
            <EmptyState as="article" title={copy.career.emptyTitle}>
              {copy.career.emptyDescription}
            </EmptyState>
          )}
        </div>
      </Section>

      <Section
        id="testimoni-alumni"
        eyebrow={copy.testimonial.eyebrow}
        title={copy.testimonial.title}
        description={copy.testimonial.description}
      >
        <div className="grid cards-2">
          {testimonials.length ? (
            testimonials.map((item) => (
              <article key={item.id} className={cx("card", styles.quoteCard)}>
                <p className={styles.quoteMark}>"</p>
                <blockquote>{toExcerpt(item.testimonial, 240)}</blockquote>
                <div className={styles.quoteMeta}>
                  <strong>{item.name}</strong>
                  <span>
                    {item.major} - {copy.testimonial.badgePrefix} {item.graduation_year}
                  </span>
                </div>
              </article>
            ))
          ) : (
            <EmptyState as="article" title={copy.testimonial.emptyTitle}>
              {copy.testimonial.emptyDescription}
            </EmptyState>
          )}
        </div>
      </Section>

      <section className="section cta-section">
        <div className="container">
          <article className="cta-card">
            <p className="eyebrow">{copy.cta.eyebrow}</p>
            <h2>{copy.cta.title}</h2>
            <p>{copy.cta.description}</p>
            <div className="section-cta">
              <Link href={`/${locale}/informasi`} className="button button-primary">
                {copy.cta.button}
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params)?.lang);
  const data = await getAlumniPageDataSafe(undefined, locale, METADATA_FETCH_BEHAVIOR);
  const featuredAlumni = data.alumni[0];

  return buildPageMetadata({
    locale,
    pathname: "/profil-alumni",
    title: "Profil Alumni",
    description: toExcerpt(
      featuredAlumni?.testimonial ?? featuredAlumni?.achievement ?? featuredAlumni?.current_job,
      160,
      "Profil alumni yang dipublikasikan dari backend admin.",
    ),
    image: featuredAlumni?.photo,
    keywords: ["profil alumni", "alumni", "SMA ICMBS"],
  });
}
