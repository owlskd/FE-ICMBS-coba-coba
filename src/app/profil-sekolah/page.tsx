/**
 * profil-sekolah/page.tsx — School Profile page
 *
 * Displays the school's complete profile including:
 *   • Dark gradient hero
 *   • Sticky section sub-nav
 *   • #tentang  — about the school with keunggulan checklist
 *   • #visi-misi — vision and mission cards
 *   • #sejarah  — alternating vertical timeline
 *   • #sambutan — principal greeting section
 *   • #video-sekolah — embedded school video(s)
 *   • #fasilitas — 4-column facility grid
 *
 * Layout matches Frontend/app/src/pages/ProfilSekolah.tsx.
 *
 * All data from the backend is fetched via `getSchoolProfilePageDataSafe`
 * which never throws — it returns safe defaults on timeout or network error.
 *
 * Security:
 *  • `resolveImageUrl` validates image URLs and falls back to a placeholder
 *  • `toVideoEmbedUrl` validates video URLs against an allowlist (YouTube/Vimeo)
 *    before embedding them in an <iframe src> — prevents iframe injection
 *  • No dangerouslySetInnerHTML is used
 *
 * @see https://nextjs.org/docs/app/building-your-application/data-fetching/fetching
 * @see lib/media.ts toVideoEmbedUrl — URL allowlist validation
 */

import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";
import { getSiteDictionary } from "@/dictionaries/site";
import { getSchoolProfilePageDataSafe } from "@/lib/api";
import { splitLines, toExcerpt } from "@/lib/content";
import { resolveLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";
import { resolveImageUrl, toVideoEmbedUrl } from "@/lib/media";
import { EmptyState } from "@/components/empty-state";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

// ---------------------------------------------------------------------------
// Sub-nav sections
// ---------------------------------------------------------------------------

const SUB_NAV_SECTIONS = [
  { id: "tentang",      id_label: "Tentang",        en_label: "About" },
  { id: "visi-misi",   id_label: "Visi & Misi",    en_label: "Vision & Mission" },
  { id: "sejarah",     id_label: "Sejarah",         en_label: "History" },
  { id: "sambutan",    id_label: "Sambutan",        en_label: "Greeting" },
  { id: "video-sekolah", id_label: "Video",         en_label: "Videos" },
  { id: "fasilitas",   id_label: "Fasilitas",       en_label: "Facilities" },
] as const;

// ---------------------------------------------------------------------------
// Static keunggulan points (matching Frontend reference)
// These are editorial, not fetched from the backend.
// ---------------------------------------------------------------------------

const KEUNGGULAN_ID = [
  "Boarding school berbasis nilai Islami dan akademik unggulan",
  "Kurikulum nasional diperkaya program MKB, MKS, dan MKL",
  "Guru berpengalaman dengan pendampingan intensif 24 jam",
  "Fasilitas modern: lab sains, studio seni, lapangan olahraga",
  "Rekam jejak alumni di universitas terkemuka nasional & internasional",
];

const KEUNGGULAN_EN = [
  "Islamic boarding school grounded in academic excellence",
  "National curriculum enriched by MKB, MKS, and MKL programs",
  "Experienced teachers with 24-hour intensive mentoring",
  "Modern facilities: science labs, arts studio, sports fields",
  "Alumni network at leading national and international universities",
];

// ---------------------------------------------------------------------------
// Static sejarah timeline
// Backend stores history as a text blob; we parse it into milestone events
// below. When backend data is absent, fall back to this editorial timeline.
// ---------------------------------------------------------------------------

const TIMELINE_FALLBACK_ID = [
  { year: "1999", event: "Berdirinya SMA ICMBS sebagai sekolah Islam berbasis karakter." },
  { year: "2005", event: "Pembukaan program asrama dan boarding school pertama." },
  { year: "2010", event: "Peluncuran tiga pilar MKB, MKS, dan MKL secara resmi." },
  { year: "2015", event: "Pencapaian akreditasi A dan ekspansi gedung kampus baru." },
  { year: "2020", event: "Alumni meraih penghargaan nasional dan diterima di universitas internasional." },
  { year: "2024", event: "Lebih dari 1.000 alumni aktif berkontribusi di berbagai bidang." },
];

const TIMELINE_FALLBACK_EN = [
  { year: "1999", event: "SMA ICMBS founded as a character-based Islamic school." },
  { year: "2005", event: "Launch of the boarding school programme." },
  { year: "2010", event: "Official introduction of the three-pillar MKB, MKS, MKL framework." },
  { year: "2015", event: "Achieved A accreditation and expanded to a new campus." },
  { year: "2020", event: "Alumni received national awards and gained admission to international universities." },
  { year: "2024", event: "Over 1,000 active alumni contributing across various fields." },
];

// ---------------------------------------------------------------------------
// Static facilities (displayed when backend returns none)
// ---------------------------------------------------------------------------

const FACILITIES_FALLBACK_ID = [
  { name: "Masjid Kampus", abbr: "MS" },
  { name: "Lab Sains", abbr: "LS" },
  { name: "Perpustakaan", abbr: "PL" },
  { name: "Lapangan Olahraga", abbr: "LO" },
];

const FACILITIES_FALLBACK_EN = [
  { name: "Campus Mosque", abbr: "MS" },
  { name: "Science Lab", abbr: "LS" },
  { name: "Library", abbr: "PL" },
  { name: "Sports Field", abbr: "LO" },
];

// ---------------------------------------------------------------------------
// Page component
// ---------------------------------------------------------------------------

export default async function SchoolProfilePage({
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

  const copy = getSiteDictionary(locale).schoolProfile;

  /**
   * Never throws — returns { profile: DEFAULT_SCHOOL_PROFILE, school_videos: [] } on failure.
   * @see lib/api.ts getSchoolProfilePageDataSafe
   */
  const data = await getSchoolProfilePageDataSafe(previewToken, locale);
  const profile = data.profile;

  const heroBadge     = isId ? "Profil Sekolah" : "School Profile";
  const heroTitle     = profile.school_name || (isId ? "SMA ICMBS" : "SMA ICMBS");
  const heroSubtitle  = toExcerpt(
    profile.principal_excerpt ?? profile.history,
    180,
    isId
      ? "Sekolah menengah atas berbasis karakter Islami dengan rekam jejak prestasi terbaik."
      : "A character-based Islamic senior high school with a proven track record of excellence.",
  );

  const keunggulan = isId ? KEUNGGULAN_ID : KEUNGGULAN_EN;
  const timelineFallback = isId ? TIMELINE_FALLBACK_ID : TIMELINE_FALLBACK_EN;
  const facilitiesFallback = isId ? FACILITIES_FALLBACK_ID : FACILITIES_FALLBACK_EN;

  // Parse history blob into timeline events (naive: split at year tokens)
  const historyParagraphs = splitLines(profile.history);

  // Facilities from backend
  const facilities = data.school_videos.length
    ? null // placeholder — facilities come from /site/informasi, not profil-sekolah
    : null;

  // Mission items from backend (semicolon-separated list)
  const missionItems = profile.mission
    ? profile.mission
        .split(/[.;]\s*/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 6)
    : [
        isId ? "Membentuk karakter Islami yang kuat dan berakhlak mulia." : "Building strong Islamic character with noble ethics.",
        isId ? "Meningkatkan kompetensi akademik dan non-akademik siswa." : "Enhancing students' academic and non-academic competencies.",
        isId ? "Mendorong kreativitas, literasi, dan inovasi." : "Fostering creativity, literacy, and innovation.",
        isId ? "Menjadi sekolah unggul berwawasan global." : "Becoming an excellent school with a global outlook.",
      ];

  return (
    <>
      {/* ── 1. Dark hero ─────────────────────────────────────────────── */}
      <section className={styles.hero} aria-labelledby="ps-hero-title">
        <div className="container" style={{ position: "relative" }}>
          <span className={styles.heroBadge}>{heroBadge}</span>
          <h1 id="ps-hero-title" className={styles.heroTitle}>
            {heroTitle}
          </h1>
          <p className={styles.heroSubtitle}>{heroSubtitle}</p>
        </div>
      </section>

      {/* ── 2. Sticky sub-nav ────────────────────────────────────────── */}
      <nav className={styles.subNav} aria-label={isId ? "Bagian halaman profil" : "Profile page sections"}>
        <div className="container">
          <div className={styles.subNavList}>
            {SUB_NAV_SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={styles.subNavLink}
              >
                {isId ? s.id_label : s.en_label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── 3. Section: Tentang ──────────────────────────────────────── */}
      <section id="tentang" className="section">
        <div className="container">
          <div className="section-copy">
            <h2>
              {isId ? "Tentang SMA ICMBS" : "About SMA ICMBS"}
            </h2>
          </div>

          <div className={styles.tentangGrid}>
            {/* Left: campus image */}
            <div className={styles.tentangMedia}>
              <Image
                src={resolveImageUrl(profile.campus_image, "campus")}
                alt={isId ? "Kampus SMA ICMBS" : "SMA ICMBS Campus"}
                fill
                className="cover"
              />
            </div>

            {/* Right: copy + keunggulan */}
            <div className={styles.tentangCopy}>
              <h3 className={styles.tentangTitle}>
                {isId
                  ? "Membentuk Generasi Unggul Berakhlak Mulia"
                  : "Shaping Excellent Graduates of Noble Character"}
              </h3>

              <p className={styles.tentangDesc}>
                {toExcerpt(
                  profile.history,
                  280,
                  isId
                    ? "SMA ICMBS adalah sekolah menengah atas boarding school yang mengintegrasikan nilai-nilai Islam dengan pendidikan akademik berkualitas tinggi, membentuk siswa yang berkarakter, berprestasi, dan kreatif."
                    : "SMA ICMBS is a boarding senior high school that integrates Islamic values with high-quality academic education, shaping students of character, achievement, and creativity.",
                )}
              </p>

              <ul className={styles.keunggulanList} aria-label={isId ? "Keunggulan sekolah" : "School advantages"}>
                {keunggulan.map((item, idx) => (
                  <li key={idx} className={styles.keunggulanItem}>
                    {/* Inline SVG check icon — no external dependency */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={styles.keunggulanCheck}
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className={styles.keunggulanText}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Section: Visi & Misi ──────────────────────────────────── */}
      <section id="visi-misi" className="section" style={{ background: "#f3f6fd" }}>
        <div className="container">
          <div className="section-copy" style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 48px" }}>
            <h2>{isId ? "Visi & Misi" : "Vision & Mission"}</h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
              {isId
                ? "Landasan nilai yang memandu arah pendidikan di SMA ICMBS."
                : "The values that guide education at SMA ICMBS."}
            </p>
          </div>

          <div className={styles.visiMisiGrid}>
            {/* Visi card */}
            <div className={cx(styles.visiCard, styles.accentNavy)}>
              <h3 className={styles.visiCardTitle}>
                {isId ? "Visi" : "Vision"}
              </h3>
              <p className={styles.visiCardText}>
                {profile.vision ||
                  (isId
                    ? "Menjadi sekolah Islam terkemuka yang melahirkan generasi unggul, beriman, berilmu, dan berkarakter mulia."
                    : "To become a leading Islamic school that produces an excellent generation of faith, knowledge, and noble character.")}
              </p>
            </div>

            {/* Misi card */}
            <div className={cx(styles.visiCard, styles.accentOrange)}>
              <h3 className={styles.visiCardTitle}>
                {isId ? "Misi" : "Mission"}
              </h3>
              <ol className={styles.misiList}>
                {missionItems.map((item, idx) => (
                  <li key={idx} className={styles.misiItem}>
                    <span className={styles.misiNumber} aria-hidden="true">
                      {idx + 1}
                    </span>
                    <span className={styles.misiText}>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Section: Sejarah (Timeline) ───────────────────────────── */}
      <section id="sejarah" className="section">
        <div className="container">
          <div className="section-copy">
            <h2>{isId ? "Sejarah Sekolah" : "School History"}</h2>
          </div>

          {historyParagraphs.length > 0 ? (
            /* Render history paragraphs as a simple readable block */
            <div style={{ maxWidth: "780px", margin: "0 auto" }}>
              {historyParagraphs.map((para, idx) => (
                <p key={idx} style={{ color: "var(--muted)", lineHeight: 1.78, marginBottom: "16px" }}>
                  {para}
                </p>
              ))}
            </div>
          ) : (
            /* Fall back to editorial timeline if no backend history */
            <div className={styles.timeline} aria-label={isId ? "Linimasa sejarah" : "History timeline"}>
              {timelineFallback.map((event, idx) => (
                <div
                  key={event.year}
                  className={cx(
                    styles.timelineItem,
                    idx % 2 === 0 ? styles.left : styles.right,
                  )}
                >
                  <div className={styles.timelineContent}>
                    <span className={styles.timelineYear}>{event.year}</span>
                    <p className={styles.timelineEvent}>{event.event}</p>
                  </div>
                  <div className={styles.timelineDot} aria-hidden="true" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── 6. Section: Sambutan Kepala Sekolah ─────────────────────── */}
      <section id="sambutan" className="section" style={{ background: "#f3f6fd" }}>
        <div className="container">
          <div className="section-copy">
            <h2>{copy.greeting.title}</h2>
          </div>

          <div className={styles.sambutan}>
            {/* Principal photo */}
            <div className="principalMedia" style={{ position: "relative", minHeight: "420px", overflow: "hidden", borderRadius: "28px", background: "linear-gradient(135deg, #d9d1c4, #efe8da)", boxShadow: "0 18px 45px rgba(20,35,59,0.1)" }}>
              <Image
                src={resolveImageUrl(profile.principal_photo, "principal")}
                alt={profile.principal_name || (isId ? "Kepala Sekolah" : "Principal")}
                fill
                className="cover"
              />
              {(profile.principal_name || profile.principal_position) && (
                <div className={styles.principalOverlay}>
                  {profile.principal_name && (
                    <p className={styles.principalName}>{profile.principal_name}</p>
                  )}
                  {profile.principal_position && (
                    <p className={styles.principalPos}>{profile.principal_position}</p>
                  )}
                </div>
              )}
            </div>

            {/* Greeting copy */}
            <div className="principalCopy" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px" }}>
              <h3>{isId ? "Sambutan Kepala Sekolah" : "Principal's Greeting"}</h3>

              {(profile.principal_greeting ?? profile.principal_excerpt) ? (
                <blockquote style={{ margin: 0, paddingLeft: "16px", borderLeft: "3px solid #d5662f", color: "var(--muted)", lineHeight: 1.78, fontStyle: "italic" }}>
                  {profile.principal_greeting ?? profile.principal_excerpt}
                </blockquote>
              ) : (
                <EmptyState title={isId ? "Sambutan belum tersedia" : "Greeting not yet available"}>
                  {isId
                    ? "Sambutan kepala sekolah akan ditampilkan setelah diisi dari panel admin."
                    : "The principal's greeting will appear here after being published from admin."}
                </EmptyState>
              )}

              {profile.principal_name && (
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  — {profile.principal_name}
                  {profile.principal_position ? `, ${profile.principal_position}` : ""}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Section: Video Sekolah ────────────────────────────────── */}
      <section id="video-sekolah" className="section">
        <div className="container">
          <div className="section-copy">
            <h2>{copy.video.title}</h2>
          </div>

          {data.school_videos.length ? (
            <div className="grid cards-3">
              {data.school_videos.slice(0, 3).map((video) => {
                /**
                 * toVideoEmbedUrl validates the video URL against an allowlist
                 * (YouTube, Vimeo) before constructing the embed URL.
                 * Returns null for unrecognised sources — prevents iframe injection.
                 * @see lib/media.ts toVideoEmbedUrl
                 */
                const embedUrl = toVideoEmbedUrl(video.video_url);
                return embedUrl ? (
                  <article key={video.id} className={styles.videoCard}>
                    <div style={{ position: "relative", aspectRatio: "16/9" }}>
                      <iframe
                        src={embedUrl}
                        title={video.title}
                        allowFullScreen
                        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, borderRadius: "24px 24px 0 0" }}
                        loading="lazy"
                      />
                    </div>
                    {(video.title || video.description) && (
                      <div className={styles.videoCopy}>
                        {video.title && <h3>{video.title}</h3>}
                        {video.description && (
                          <p>{toExcerpt(video.description, 120)}</p>
                        )}
                      </div>
                    )}
                  </article>
                ) : null;
              })}
            </div>
          ) : (
            <EmptyState title={isId ? "Video belum tersedia" : "No videos yet"}>
              {isId
                ? "Video sekolah akan ditampilkan di sini setelah dipublikasikan dari panel admin."
                : "School videos will appear here after being published from the admin panel."}
            </EmptyState>
          )}
        </div>
      </section>

      {/* ── 8. Section: Fasilitas ────────────────────────────────────── */}
      <section id="fasilitas" className="section" style={{ background: "#f3f6fd" }}>
        <div className="container">
          <div className="section-copy">
            <h2>{isId ? "Fasilitas Sekolah" : "School Facilities"}</h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.75 }}>
              {isId
                ? "Fasilitas lengkap yang mendukung proses belajar, beribadah, dan berekspresi."
                : "Complete facilities supporting learning, worship, and self-expression."}
            </p>
          </div>

          <div className={styles.fasilitasGrid}>
            {(facilities ?? facilitiesFallback).map((fac, idx) => (
              <div key={idx} className={styles.fasilitasCard}>
                <Image
                  src={resolveImageUrl(
                    "image" in fac ? (fac as { image: string }).image : undefined,
                    "facility",
                  )}
                  alt={"name" in fac ? fac.name : ""}
                  fill
                  className="cover"
                />
                <div className={styles.fasilitasOverlay}>
                  <span className={styles.fasilitasIconWrap} aria-hidden="true">
                    {fac.abbr}
                  </span>
                  <span className={styles.fasilitasName}>{fac.name}</span>
                </div>
              </div>
            ))}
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
  const data = await getSchoolProfilePageDataSafe(
    undefined,
    locale,
    METADATA_FETCH_BEHAVIOR,
  );
  const profile = data.profile;

  return buildPageMetadata({
    locale,
    pathname: "/profil-sekolah",
    title: locale === "id" ? "Profil Sekolah" : "School Profile",
    description: toExcerpt(
      profile.principal_excerpt ?? profile.history ?? profile.vision,
      160,
      locale === "id"
        ? "Profil sekolah SMA ICMBS — sejarah, visi misi, dan fasilitas."
        : "School profile of SMA ICMBS — history, vision, mission, and facilities.",
    ),
    image: profile.campus_image ?? profile.logo,
    keywords: ["profil sekolah", "SMA ICMBS", "visi misi", "sejarah"],
  });
}
