/**
 * program-unggulan/page.tsx — Featured Programs page
 *
 * Displays the three flagship programs of SMA ICMBS:
 *   MKB  Membangun Karakter Belajar  (character & discipline)
 *   MKS  Membangun Kompetensi Siswa   (academic achievement & skills)
 *   MKL  Membangun Kreativitas & Literasi (creativity & literacy)
 *
 * Layout (matching Frontend/app/src/pages/ProgramUnggulan.tsx):
 *   1. Dark gradient hero / section header
 *   2. Three alternating content blocks — each with:
 *      • Icon + title + description + activity chips (static, editorial copy)
 *      • A coloured gradient visual box (right / left alternating)
 *      • Backend-driven detail sub-section (organisations, achievements, MKL programmes)
 *
 * Data fetching:
 *   • All backend data arrives at render time (React Server Component).
 *   • `getSelfDevelopmentPageDataSafe` is used throughout — it never throws;
 *     on timeout or network failure it returns safe default values.
 *
 * Security:
 *   • All external URLs pass through `resolveMediaUrl` / `toVideoEmbedUrl`
 *     which validate schemes and hostnames against an allowlist (CSP-safe).
 *   • `resolveImageUrl` falls back to a placeholder; never returns user data as-is.
 *   • No `dangerouslySetInnerHTML` is used.
 *
 * @see https://nextjs.org/docs/app/building-your-application/data-fetching/fetching
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { Section } from "@/components/section";
import { EmptyState } from "@/components/empty-state";
import { getSelfDevelopmentPageDataSafe } from "@/lib/api";
import { toExcerpt } from "@/lib/content";
import { getIntlLocale, resolveLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";
import { resolveImageUrl } from "@/lib/media";
import { PPDB_EXTERNAL_URL } from "@/lib/site";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

// ---------------------------------------------------------------------------
// Date helpers
// ---------------------------------------------------------------------------

function formatDate(date: string | null, locale: Locale): string {
  if (!date) return "–";
  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function formatDateRange(
  startDate: string,
  endDate: string | null,
  locale: Locale,
): string {
  if (!endDate || endDate === startDate) return formatDate(startDate, locale);
  return `${formatDate(startDate, locale)} – ${formatDate(endDate, locale)}`;
}

// ---------------------------------------------------------------------------
// Static editorial content
//
// These descriptions and activity lists reflect the school's programme structure
// and are intentionally NOT fetched from the API — they are stable, editorial
// content that should not change with every admin edit.
//
// @see Frontend/app/src/pages/ProgramUnggulan.tsx programs[]
// ---------------------------------------------------------------------------

/**
 * Activity chip definition — icon abbreviation + display name.
 * Kept as a plain object so there is no runtime icon-library dependency.
 */
type Activity = { abbr: string; name: string };

const PROGRAMS_ID = [
  {
    id: "mkb",
    badge: "MKB",
    title: "Membangun Karakter Belajar",
    description:
      "Program pembentukan karakter melalui kegiatan struktural seperti Morning Greeting, Qur\u2019an Hour, dan pembiasaan disiplin boarding school.",
    accent: "navy" as const,
    activities: [
      { abbr: "MG", name: "Morning Greeting" },
      { abbr: "QH", name: "Qur\u2019an Hour" },
      { abbr: "SM", name: "Spiritual Mentoring" },
      { abbr: "CS", name: "Community Service" },
    ] satisfies Activity[],
  },
  {
    id: "mks",
    badge: "MKS",
    title: "Membangun Kompetensi Siswa",
    description:
      "Pengembangan kompetensi akademik dan non-akademik melalui ekstrakurikuler unggulan seperti robotik, debat, dan olahraga.",
    accent: "orange" as const,
    activities: [
      { abbr: "RB", name: "Robotics Club" },
      { abbr: "DB", name: "English Debate" },
      { abbr: "OR", name: "Futsal & Basket" },
      { abbr: "OS", name: "Science Olympiad" },
    ] satisfies Activity[],
  },
  {
    id: "mkl",
    badge: "MKL",
    title: "Membangun Kreativitas & Literasi",
    description:
      "Program literasi dan kreativitas yang mencakup klub literasi, seni, kewirausahaan, dan inovasi teknologi.",
    accent: "blue" as const,
    activities: [
      { abbr: "LT", name: "Literature Club" },
      { abbr: "SN", name: "Music & Arts" },
      { abbr: "KW", name: "Entrepreneurship" },
      { abbr: "CD", name: "Coding Club" },
    ] satisfies Activity[],
  },
] as const;

const PROGRAMS_EN = [
  {
    id: "mkb",
    badge: "MKB",
    title: "Building Learning Character",
    description:
      "Character building through structured activities like Morning Greeting, Qur\u2019an Hour, and boarding-school discipline habits.",
    accent: "navy" as const,
    activities: [
      { abbr: "MG", name: "Morning Greeting" },
      { abbr: "QH", name: "Qur\u2019an Hour" },
      { abbr: "SM", name: "Spiritual Mentoring" },
      { abbr: "CS", name: "Community Service" },
    ] satisfies Activity[],
  },
  {
    id: "mks",
    badge: "MKS",
    title: "Building Student Competence",
    description:
      "Academic and non-academic competency development through extracurricular activities such as robotics, debate, and sports.",
    accent: "orange" as const,
    activities: [
      { abbr: "RB", name: "Robotics Club" },
      { abbr: "DB", name: "English Debate" },
      { abbr: "OR", name: "Futsal & Basketball" },
      { abbr: "OS", name: "Science Olympiad" },
    ] satisfies Activity[],
  },
  {
    id: "mkl",
    badge: "MKL",
    title: "Building Creativity & Literacy",
    description:
      "Literacy and creativity programs encompassing literature clubs, arts, entrepreneurship, and technology innovation.",
    accent: "blue" as const,
    activities: [
      { abbr: "LT", name: "Literature Club" },
      { abbr: "SN", name: "Music & Arts" },
      { abbr: "KW", name: "Entrepreneurship" },
      { abbr: "CD", name: "Coding Club" },
    ] satisfies Activity[],
  },
] as const;

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default async function FeaturedProgramsPage({
  searchParams,
  params,
}: {
  searchParams?: Promise<{ previewToken?: string }>;
  params?: Promise<{ lang?: string }>;
}) {
  const cx = (...cls: Array<string | false | null | undefined>) =>
    cls.filter(Boolean).join(" ");

  const previewToken = (await searchParams)?.previewToken;
  const langParam = (await params)?.lang;
  const locale: Locale = resolveLocale(langParam);
  const isId = locale === "id";

  /**
   * `getSelfDevelopmentPageDataSafe` never rejects — on timeout or error it
   * returns empty arrays so the page always renders.
   * @see lib/api.ts getSelfDevelopmentPageDataSafe
   */
  const data = await getSelfDevelopmentPageDataSafe(previewToken, locale);

  const programs = isId ? PROGRAMS_ID : PROGRAMS_EN;

  const heroTitle = isId
    ? "Program Pembentukan Karakter & Kompetensi"
    : "Character & Competency Building Programs";

  const heroBadge = isId ? "Program Unggulan" : "Featured Programs";

  const heroSubtitle = isId
    ? "Tiga pilar program unggulan ICMBS yang dirancang secara komprehensif untuk membentuk siswa yang berkarakter, berkompetensi, dan kreatif."
    : "Three flagship programs of ICMBS designed comprehensively to shape students with character, competency, and creativity.";

  const activitiesLabel = isId ? "Kegiatan:" : "Activities:";
  const backendDataLabel = isId ? "Data dari backend" : "Backend data";

  // Backend data bucketed per program
  const organization = data.organizations[0] ?? null;
  const leadershipTraining = data.leadership_trainings[0] ?? null;

  return (
    <>
      {/* ── 1. Dark hero ─────────────────────────────────────────────── */}
      <section className={styles.hero} aria-labelledby="pu-hero-title">
        <div className="container" style={{ position: "relative" }}>
          <span className={styles.heroBadge}>{heroBadge}</span>
          <h1 id="pu-hero-title" className={styles.heroTitle}>
            {heroTitle}
          </h1>
          <p className={styles.heroSubtitle}>{heroSubtitle}</p>
        </div>
      </section>

      {/* ── 2. Program blocks ─────────────────────────────────────────── */}
      {programs.map((program, index) => {
        const isReversed = index % 2 === 1;

        return (
          <section
            key={program.id}
            id={program.id}
            className={styles.programBlock}
            aria-labelledby={`${program.id}-title`}
          >
            <div className="container">
              <div
                className={cx(
                  styles.programInner,
                  isReversed && styles.reversed,
                )}
              >
                {/* Content column */}
                <div className={styles.programContent}>
                  {/* Icon badge */}
                  <div className={cx(styles.programIconWrap, styles[program.accent])}>
                    {/* Inline SVG — appropriate icon per program */}
                    {program.accent === "navy" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    )}
                    {program.accent === "orange" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                      </svg>
                    )}
                    {program.accent === "blue" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
                      </svg>
                    )}
                  </div>

                  <h2 id={`${program.id}-title`} className={styles.programTitle}>
                    {program.badge} — {program.title}
                  </h2>

                  <p className={styles.programDesc}>{program.description}</p>

                  {/* Activity chips */}
                  <p className={styles.activitiesLabel} aria-hidden="true">
                    {activitiesLabel}
                  </p>
                  <div
                    className={styles.activitiesGrid}
                    role="list"
                    aria-label={activitiesLabel}
                  >
                    {program.activities.map((act) => (
                      <div
                        key={act.abbr}
                        className={styles.activityChip}
                        role="listitem"
                      >
                        <span
                          className={cx(
                            styles.activityIcon,
                            styles[program.accent],
                          )}
                          aria-hidden="true"
                        >
                          {act.abbr}
                        </span>
                        <span className={styles.activityName}>{act.name}</span>
                      </div>
                    ))}
                  </div>

                  {/* ── Backend-driven sub-section ─────────────────────── */}
                  {program.id === "mkb" && (
                    <div className={styles.dataSection}>
                      <p className={styles.dataSectionLabel}>{backendDataLabel}</p>
                      <div className={styles.leadershipGrid}>
                        {/* Organisation card */}
                        <article className={styles.panel}>
                          <div className={styles.panelHead}>
                            <span className={cx(styles.panelIcon, styles.panelIconBlue)}>
                              MK
                            </span>
                            <div>
                              <p className="pill">
                                {isId ? "Organisasi Siswa" : "Student Organisation"}
                              </p>
                              <h3>
                                {organization?.name ??
                                  (isId
                                    ? "Pembinaan Organisasi Siswa"
                                    : "Student Organisation Program")}
                              </h3>
                            </div>
                          </div>
                          <p>
                            {toExcerpt(
                              organization?.description,
                              220,
                              isId
                                ? "Organisasi siswa menjadi ruang latihan tanggung jawab dan budaya belajar."
                                : "Student organisations provide a space for responsibility and learning culture.",
                            )}
                          </p>
                          {organization && (
                            <div className={styles.factList}>
                              <div className={styles.factListRow}>
                                <span>{isId ? "Periode" : "Period"}</span>
                                <strong>{organization.period ?? "–"}</strong>
                              </div>
                              <div className={styles.factListRow}>
                                <span>{isId ? "Ketua" : "Leader"}</span>
                                <strong>{organization.leader_name ?? "–"}</strong>
                              </div>
                              {organization.vice_leader_name && (
                                <div className={styles.factListRow}>
                                  <span>{isId ? "Wakil Ketua" : "Vice Leader"}</span>
                                  <strong>{organization.vice_leader_name}</strong>
                                </div>
                              )}
                            </div>
                          )}
                        </article>

                        {/* Leadership training card */}
                        <article className={styles.panel}>
                          <div className={styles.panelHead}>
                            <span className={cx(styles.panelIcon, styles.panelIconOrange)}>
                              KB
                            </span>
                            <div>
                              <p className="pill">
                                {isId ? "Latihan Kepemimpinan" : "Leadership Training"}
                              </p>
                              <h3>
                                {leadershipTraining?.title ??
                                  (isId
                                    ? "Pembiasaan Karakter dan Kepemimpinan"
                                    : "Character and Leadership Practice")}
                              </h3>
                            </div>
                          </div>
                          <p>
                            {toExcerpt(
                              leadershipTraining?.description,
                              220,
                              isId
                                ? "Program kepemimpinan membantu siswa membangun disiplin dan kerja tim."
                                : "Leadership programs help students build discipline and teamwork.",
                            )}
                          </p>
                          {leadershipTraining && (
                            <div className={styles.factList}>
                              <div className={styles.factListRow}>
                                <span>{isId ? "Waktu" : "Schedule"}</span>
                                <strong>
                                  {formatDateRange(
                                    leadershipTraining.start_date,
                                    leadershipTraining.end_date,
                                    locale,
                                  )}
                                </strong>
                              </div>
                              <div className={styles.factListRow}>
                                <span>{isId ? "Lokasi" : "Location"}</span>
                                <strong>{leadershipTraining.location ?? "–"}</strong>
                              </div>
                              {typeof leadershipTraining.participants_count === "number" && (
                                <div className={styles.factListRow}>
                                  <span>{isId ? "Peserta" : "Participants"}</span>
                                  <strong>
                                    {leadershipTraining.participants_count}{" "}
                                    {isId ? "siswa" : "students"}
                                  </strong>
                                </div>
                              )}
                            </div>
                          )}
                        </article>
                      </div>
                    </div>
                  )}

                  {program.id === "mks" && data.achievements.length > 0 && (
                    <div className={styles.dataSection}>
                      <p className={styles.dataSectionLabel}>
                        {isId ? "Prestasi Siswa" : "Student Achievements"}
                      </p>
                      <div className={styles.achievementScroll}>
                        {data.achievements.slice(0, 4).map((item) => (
                          <article key={item.id} className={styles.featureCard}>
                            <div className={styles.featureThumb}>
                              <Image
                                src={resolveImageUrl(item.image, "program")}
                                alt={item.title}
                                fill
                                className="cover"
                              />
                              <span className={cx(styles.cardPill, styles.cardPillOrange)}>
                                {item.level}
                              </span>
                            </div>
                            <div className={styles.cardCopy}>
                              <h3>{item.title}</h3>
                              <p>{item.student_name}</p>
                              <p className="meta">
                                {item.field} · {item.year}
                              </p>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}

                  {program.id === "mkl" && data.mkl_programs.length > 0 && (
                    <div className={styles.dataSection}>
                      <p className={styles.dataSectionLabel}>
                        {isId ? "Program MKL" : "MKL Programs"}
                      </p>
                      <div className={styles.mklGrid}>
                        {data.mkl_programs.slice(0, 4).map((item) => (
                          <article key={item.id} className={styles.featureCard}>
                            <div className={styles.featureThumb}>
                              <Image
                                src={resolveImageUrl(item.photo, "program")}
                                alt={item.name}
                                fill
                                className="cover"
                              />
                              <span className={cx(styles.cardPill, styles.cardPillNavy)}>
                                {item.coach}
                              </span>
                            </div>
                            <div className={styles.cardCopy}>
                              <h3>{item.name}</h3>
                              <p>{toExcerpt(item.description, 120)}</p>
                              {item.schedule && (
                                <p className="meta">{item.schedule}</p>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Visual column — gradient box */}
                <div
                  className={cx(
                    styles.programVisual,
                    styles[program.accent],
                    styles.programContent,
                  )}
                  aria-hidden="true"
                >
                  <div className={styles.programVisualInner}>
                    {program.accent === "navy" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.programVisualIcon}>
                        <path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                      </svg>
                    )}
                    {program.accent === "orange" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.programVisualIcon}>
                        <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                      </svg>
                    )}
                    {program.accent === "blue" && (
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={styles.programVisualIcon}>
                        <path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" />
                      </svg>
                    )}
                    <p className={styles.programVisualId}>{program.badge}</p>
                    <p className={styles.programVisualLabel}>{program.title}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* ── 3. CTA ───────────────────────────────────────────────────── */}
      <section className="section" style={{ background: "#f3f6fd" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
            {isId
              ? "Bergabunglah bersama keluarga besar ICMBS"
              : "Join the ICMBS family"}
          </h2>
          <p style={{ color: "var(--muted)", marginBottom: "28px" }}>
            {isId
              ? "Daftarkan putra-putri Anda dan wujudkan potensi terbaik mereka."
              : "Enrol your child and unlock their full potential."}
          </p>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href={PPDB_EXTERNAL_URL}
              className="button button-primary"
              target="_blank"
              rel="noopener noreferrer external"
            >
              {isId ? "Daftar Sekarang" : "Register Now"}
            </a>
            <Link href={`/${locale}/informasi`} className="button button-secondary">
              {isId ? "Lihat Informasi" : "View Updates"}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------
// Metadata
// ---------------------------------------------------------------------------

export async function generateMetadata({
  params,
}: {
  params?: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params)?.lang);
  const data = await getSelfDevelopmentPageDataSafe(
    undefined,
    locale,
    METADATA_FETCH_BEHAVIOR,
  );

  return buildPageMetadata({
    locale,
    pathname: "/program-unggulan",
    title: "Program Unggulan",
    description: toExcerpt(
      data.organizations[0]?.description ??
        data.leadership_trainings[0]?.description ??
        data.mkl_programs[0]?.description,
      160,
      locale === "id"
        ? "Tiga program unggulan ICMBS: MKB, MKS, dan MKL."
        : "Three flagship programs of ICMBS: MKB, MKS, and MKL.",
    ),
    image:
      data.achievements[0]?.image ??
      data.mkl_programs[0]?.photo ??
      data.organizations[0]?.image,
    keywords: ["program unggulan", "MKB", "MKS", "MKL", "ICMBS"],
  });
}
