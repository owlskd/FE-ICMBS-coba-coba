import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import programMkbImage from "@/image/Kegiatan/1755932986_ee4f3fe0e10f3e1590b3.jpg";
import programMksImage from "@/image/Kegiatan/1755933511_28471ba09e4a7ab92f97.jpg";
import programMklImage from "@/image/Kegiatan/2.jpeg";
import styles from "./home-page.module.css";
import { getFrontendHomeCopy } from "@/dictionaries/homepage-migration";
import { getSiteDictionary } from "@/dictionaries/site";
import { HeroCarousel } from "@/components/hero-carousel";
import { SpotlightTitle } from "@/components/spotlight-title";
import {
  getAlumniPageDataSafe,
  getHomePageDataSafe,
  getInformationPageDataSafe,
  getSelfDevelopmentPageDataSafe,
} from "@/lib/api";
import { toExcerpt, uniqueNonEmpty } from "@/lib/content";
import { getIntlLocale, resolveLocale, translateContentLabel, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";
import { resolveImageUrl } from "@/lib/media";
import { AlumniCardSlider } from "@/components/alumni-card-slider";
import { GalleryMarquee } from "@/components/gallery-marquee";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

function formatPublishedDate(value: string | null, locale: Locale, fallback: string): string {
  if (!value) return fallback;

  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

function inferAlumniCategory(value: string): "PTN" | "PTS" | "Kedinasan" | "Diklat" | "PTLN" | "Wirausahawan" | null {
  const normalized = value.toLowerCase();

  if (/(wirausaha|entrepreneur|owner|usaha|company|startup|business)/.test(normalized)) return "Wirausahawan";
  if (/(kedinasan|service college|government college|ipdn|stis|stan|poltekim|poltekip)/.test(normalized)) return "Kedinasan";
  if (/(diklat|pelatihan|training)/.test(normalized)) return "Diklat";
  if (/(luar negeri|foreign|international|singapore|malaysia|turki|jepang|japan|korea|australia|uk|united kingdom|usa|united states)/.test(normalized)) return "PTLN";

  if (/(universitas|university|institut|institute|politeknik|polytechnic|sekolah tinggi|college)/.test(normalized)) {
    return /(negeri|state|public|national|indonesia|gadjah mada|airlangga|sepuluh nopember|brawijaya|itb|ui|ugm|ipb|unair|unpad)/.test(normalized)
      ? "PTN"
      : "PTS";
  }

  return null;
}

function buildConicGradient(values: number[], colors: string[]): string {
  const total = values.reduce((sum, value) => sum + value, 0);

  if (!total) {
    return "conic-gradient(#d8e1f0 0deg 360deg)";
  }

  let cursor = 0;
  const stops = values.map((value, index) => {
    const start = cursor;
    cursor += (value / total) * 360;
    return `${colors[index]} ${start}deg ${cursor}deg`;
  });

  return `conic-gradient(${stops.join(", ")})`;
}

function ensureMinimumItems<T>(items: T[], minimum: number): T[] {
  if (items.length === 0) return [];
  if (items.length >= minimum) return items.slice(0, minimum);

  return Array.from({ length: minimum }, (_, index) => items[index % items.length]);
}

export default async function HomePage({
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
  const siteCopy = getSiteDictionary(locale);
  const copy = siteCopy.home;
  const frontendCopy = getFrontendHomeCopy(locale);

  const [data, alumniData, infoData, selfDevelopmentData] = await Promise.all([
    getHomePageDataSafe(previewToken, locale),
    getAlumniPageDataSafe(undefined, locale),
    getInformationPageDataSafe(undefined, locale),
    getSelfDevelopmentPageDataSafe(undefined, locale),
  ]);

  const school = data.school_profile;
  const heroSlides = (data.hero_slides.length
    ? data.hero_slides
    : school.hero_images.map((image, index) => ({
      id: index + 1,
      position: index + 1,
      kicker: copy.fallbackKicker,
      title: school.school_name,
      subtitle: school.principal_excerpt,
      tagline: copy.fallbackTagline,
      media_type: "image" as const,
      video_url: null,
      button_label: null,
      button_url: null,
      image,
      is_active: true,
    }))).slice(0, 2);

  // ── Alumni distribution: read from admin-managed stats (reflects ALL alumni)
  // Falls back to empty state gracefully if the API key is missing.
  const alumniDistribution = (alumniData.category_stats?.length
    ? alumniData.category_stats.map((stat) => ({
        key:   stat.key,
        label: stat.label,
        color: stat.color,
        total: stat.count,
      }))
    : [
        // Static fallback — shown when no data configured in admin panel yet
        { key: 'PTN',         label: copy.categories.stateUniversity,       color: '#253b80', total: 0 },
        { key: 'PTS',         label: copy.categories.privateUniversity,      color: '#f08b2b', total: 0 },
        { key: 'Kedinasan',   label: copy.categories.serviceCollege,         color: '#4f83cc', total: 0 },
        { key: 'PTLN',        label: copy.categories.internationalUniversity, color: '#2fa86f', total: 0 },
        { key: 'Diklat',      label: copy.categories.training,               color: '#8f63c9', total: 0 },
        { key: 'Wirausahawan',label: copy.categories.entrepreneur,           color: '#d35a72', total: 0 },
      ]
  );

  const donutDistribution = alumniDistribution.filter((item) => item.total > 0).slice(0, 6);
  const donutGradient = buildConicGradient(
    donutDistribution.map((item) => item.total),
    donutDistribution.map((item) => item.color),
  );

  const universityCounts = alumniData.alumni.reduce<Record<string, number>>((accumulator, item) => {
    const destination = item.higher_education?.trim();

    if (!destination) {
      return accumulator;
    }

    accumulator[destination] = (accumulator[destination] ?? 0) + 1;
    return accumulator;
  }, {});

  const topUniversities = Object.entries(universityCounts)
    .sort((left, right) => right[1] - left[1])
    .slice(0, 6);
  const topUniversityMax = topUniversities[0]?.[1] ?? 1;

  /**
   * Program cards – static copy from dictionary.
   *
   * Design rationale: the Frontend reference (ProgramUnggulanSection.tsx) uses
   * fixed, descriptive titles and descriptions for each pillar rather than
   * dynamically pulling organisation names, achievement titles, or MKL program
   * names from the API. Dynamic data was confusing (e.g. showing "Paskibra" as
   * the MKL card subtitle or "Juara 1 Olimpiade Sains" as the MKS title without
   * any context). The dedicated program-unggulan page is the right place for the
   * live backend-driven data.
   */
  const programCards = [
    {
      key: "mkb",
      title: frontendCopy.programs.mkb.title,
      displayTitle: "MKB",
      description: frontendCopy.programs.mkb.description,
      accentClassName: "is-blue",
      /** Icon abbreviation: BK = Belajar/Karakter */
      symbol: "BK",
      image: programMkbImage,
    },
    {
      key: "mks",
      title: frontendCopy.programs.mks.title,
      displayTitle: "MKS",
      description: frontendCopy.programs.mks.description,
      accentClassName: "is-orange",
      /** Icon abbreviation: KC = Kompetensi/Competency */
      symbol: "KC",
      image: programMksImage,
    },
    {
      key: "mkl",
      title: frontendCopy.programs.mkl.title,
      displayTitle: "MKL",
      description: frontendCopy.programs.mkl.description,
      accentClassName: "is-gold",
      /** Icon abbreviation: KL = Kreativitas/Literasi */
      symbol: "KL",
      image: programMklImage,
    },
  ] as const;

  const galleryImages = uniqueNonEmpty([
    ...infoData.galleries.flatMap((gallery) => gallery.images.slice(0, 3)),
    ...data.featured_facilities.slice(0, 6).map((facility) => facility.image),
    school.campus_image,
  ]).slice(0, 12);

  const galleryPattern = ["tall", "square", "square", "square", "tall", "square"];
  const featuredAchievements = uniqueNonEmpty([
    ...data.featured_achievements.map((item) => JSON.stringify(item)),
    ...selfDevelopmentData.achievements.map((item) => JSON.stringify(item)),
  ])
    .map((item) => JSON.parse(item) as (typeof data.featured_achievements)[number])
    .slice(0, 8);
  const achievementMarqueeItems =
    featuredAchievements.length > 0
      ? Array.from({ length: Math.max(4, Math.ceil(12 / featuredAchievements.length)) }, () => featuredAchievements).flat()
      : [];
  const featuredNews = ensureMinimumItems(data.latest_news, 3);
  const featuredArticles = infoData.news
    .filter((item) => !featuredNews.some((news) => news.id === item.id))
    .slice(0, 3);
  const articleCards = ensureMinimumItems(
    featuredArticles.length ? featuredArticles : infoData.news.slice(0, 3),
    3,
  );
  const campusCoordinates = {
    lat: -7.430972,
    lng: 112.68275,
  } as const;
  const mapsQuery = `${campusCoordinates.lat},${campusCoordinates.lng}`;
  const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&t=&z=17&ie=UTF8&iwloc=&output=embed`;
  const mapsExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`;
  const campusTitle = school.school_name || "Yayasan";
  const campusPhone = school.phone?.trim() || "-";
  const campusEmail = school.email?.trim() || "-";
  const campusAddress = school.address?.trim() || `${mapsQuery} (koordinat lokasi kampus)`;
  const totalAlumniTracked = alumniData.alumni.length;

  // Alumni with photos first, then the rest – max 10 cards for slider
  const sliderAlumni = [
    ...alumniData.alumni.filter((a) => a.photo),
    ...alumniData.alumni.filter((a) => !a.photo),
  ].slice(0, 10);
  const partnerItems = copy.partners.items;
  const marqueePartners = [...partnerItems, ...partnerItems];
  const admissionLabel = frontendCopy.heroSecondary;
  const featuredTestimonial =
    alumniData.alumni.find((item) => item.testimonial?.trim()) ??
    data.featured_alumni.find((item) => item.testimonial?.trim()) ??
    null;
  const heroHighlights = [
    {
      key: "spmb",
      href: `/${locale}/spmb`,
      eyebrow: locale === "id" ? "Informasi" : "Information",
      title: "SPMB",
      summary:
        locale === "id"
          ? "Akses alur pendaftaran, jadwal seleksi, dan informasi penerimaan terbaru."
          : "Access registration flow, selection schedule, and the latest admissions information.",
      icon: "document",
    },
    {
      key: "achievement",
      href: `/${locale}#prestasi-siswa`,
      eyebrow: locale === "id" ? "Sorotan" : "Highlights",
      title: locale === "id" ? "Prestasi Siswa" : "Student Achievement",
      summary:
        featuredAchievements[0]
          ? toExcerpt(
            `${featuredAchievements[0].title} - ${featuredAchievements[0].student_name}`,
            90,
          )
          : locale === "id"
            ? "Lihat capaian akademik dan non-akademik terbaik siswa ICMBS."
            : "See ICMBS students' leading academic and non-academic achievements.",
      icon: "medal",
    },
    {
      key: "testimonial",
      href: `/${locale}/profil-alumni#testimoni-alumni`,
      eyebrow: locale === "id" ? "Cerita Alumni" : "Alumni Voice",
      title: locale === "id" ? "Testimoni" : "Testimonial",
      summary:
        featuredTestimonial?.testimonial
          ? toExcerpt(featuredTestimonial.testimonial, 90)
          : locale === "id"
            ? "Baca pengalaman alumni tentang perjalanan belajar dan dampak sekolah."
            : "Read alumni experiences about their learning journey and school impact.",
      icon: "cap",
    },
  ] as const;

  return (
    <>
      <HeroCarousel
        slides={heroSlides}
        lang={locale}
      />

      <section className={styles.heroHighlightsShell} aria-label={locale === "id" ? "Sorotan beranda" : "Homepage highlights"}>
        <div className="container">
          <div className={styles.heroHighlightsCard}>
            {heroHighlights.map((item) => (
              <Link key={item.key} href={item.href} className={styles.heroHighlightItem}>
                <span className={styles.heroHighlightIcon} aria-hidden="true">
                  {item.icon === "document" ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M8 3.75h6.5L19.25 8.5V19a1.75 1.75 0 0 1-1.75 1.75H8A1.75 1.75 0 0 1 6.25 19V5.5A1.75 1.75 0 0 1 8 3.75Z" />
                      <path d="M14 3.75V8.5h4.75" />
                      <path d="M9.25 11h5.5" />
                      <path d="M9.25 14.5h5.5" />
                      <path d="M9.25 18h3.25" />
                    </svg>
                  ) : item.icon === "medal" ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 14.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Z" />
                      <path d="m9.25 14 1.1 6.25L12 18.9l1.65 1.35L14.75 14" />
                      <path d="m7.75 4.5 1.2 1.2" />
                      <path d="m16.25 4.5-1.2 1.2" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 3.75 3.75 8.9 12 14.05 20.25 8.9 12 3.75Z" />
                      <path d="M6.35 11.45v4.1c0 .45.24.86.62 1.08 1.45.84 3.18 1.37 5.03 1.37s3.58-.53 5.03-1.37c.38-.22.62-.63.62-1.08v-4.1L12 14.95l-5.65-3.5Z" />
                      <path d="M20.25 9.05v4.15" />
                    </svg>
                  )}
                </span>

                <div className={styles.heroHighlightCopy}>
                  <span className={styles.heroHighlightEyebrow}>{item.eyebrow}</span>
                  <h2>{item.title}</h2>
                  <p>{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={cx("section", styles.programs)}>
        <div className="container">
          <div className={cx(styles.sectionHeading, styles.sectionHeadingCentered)}>
            {/* Eyebrow label above the main heading */}
            {frontendCopy.programEyebrow ? <p className="eyebrow">{frontendCopy.programEyebrow}</p> : null}
            <SpotlightTitle as="h2">{frontendCopy.programTitle}</SpotlightTitle>
            <p>{frontendCopy.programSubtitle}</p>
          </div>

          <div className={styles.programGrid}>
            {programCards.map((program) => (
              <Link
                key={program.key}
                href={`/${locale}/program-unggulan`}
                className={cx(
                  styles.programCard,
                  program.accentClassName === "is-blue" && styles.programCardBlue,
                  program.accentClassName === "is-orange" && styles.programCardOrange,
                  program.accentClassName === "is-gold" && styles.programCardGold,
                )}
              >
                <div className={styles.programCardMedia} aria-hidden="true">
                    <Image
                      src={typeof program.image === "string" ? resolveImageUrl(program.image, "program") : program.image}
                      alt=""
                      fill
                      className="cover"
                      sizes="(max-width: 1100px) 100vw, 33vw"
                    />
                </div>
                <div className={styles.programCardScrim} aria-hidden="true" />
                <div className={styles.programCardTitle}>
                  <span className={styles.programIcon} aria-hidden="true">
                    {program.symbol}
                  </span>
                  <h3>{program.displayTitle}</h3>
                </div>
                <div className={styles.programCardOverlay}>
                  <div className={styles.programCardOverlayInner}>
                    <span className={styles.programCardTag}>{program.symbol}</span>
                    <h3>{program.title}</h3>
                    <p>{program.description}</p>
                    <span className={styles.programCardLink}>
                      {locale === "id" ? "Lihat Program" : "Explore Program"}
                      <span aria-hidden="true">-&gt;</span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={cx("section", styles.alumni)}>
        <div className="container">
          <div className={cx(styles.sectionHeading, styles.sectionHeadingCentered)}>
            <SpotlightTitle as="h2">{frontendCopy.alumniTitle}</SpotlightTitle>
            <p>{frontendCopy.alumniSubtitle}</p>
          </div>

          <div className="alumniSplitGrid">
            {/* ── LEFT: Donut chart + compact category list side-by-side ── */}
            <div className="alumniStatsPanel">
              <article className={cx("card", styles.alumniChartCard)}>
                <div className={styles.donutShell}>
                  {/* Large donut chart */}
                  <div className={styles.donutChart} style={{ backgroundImage: donutGradient }}>
                    <div className={styles.donutCenter}>
                      <strong>{totalAlumniTracked}+</strong>
                      <span>{frontendCopy.totalAlumniLabel}</span>
                    </div>
                  </div>

                  {/* Compact category list beside the donut */}
                  <div className={styles.donutLegend}>
                    {alumniDistribution.map((item) => (
                      <div key={item.key} className={styles.donutLegendItem}>
                        <div className={styles.donutLegendDotRow}>
                          <span className={styles.donutSwatch} style={{ backgroundColor: item.color }} aria-hidden="true" />
                        </div>
                        <span className={styles.donutLegendCount}>{item.total}+</span>
                        <span className={styles.donutLegendLabel}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </div>

            {/* ── RIGHT: Alumni photo slider ── */}
            <div>
              <AlumniCardSlider alumni={sliderAlumni} lang={locale} />
            </div>
          </div>
        </div>
      </section>

      <section className={cx("section", styles.gallery)} style={{ padding: 0 }}>
        <GalleryMarquee
          images={galleryImages}
          galleryAlt={copy.gallery.galleryAlt}
          galleryCta={frontendCopy.galleryCta}
          lang={locale}
        />
      </section>

      {featuredAchievements.length ? (
        <section id="prestasi-siswa" className={cx("section", styles.achievements)}>
          <div className="container">
            <div className={cx(styles.sectionHeading, styles.sectionHeadingCentered)}>
              <SpotlightTitle as="h2">{frontendCopy.achievementsTitle}</SpotlightTitle>
            </div>

            <div className={styles.achievementMarquee}>
              <div className={styles.achievementTrack}>
                {achievementMarqueeItems.map((achievement, index) => (
                  <article
                    key={`${achievement.id}-${index}`}
                    className={styles.achievementCard}
                    aria-hidden={index >= featuredAchievements.length}
                  >
                    <div className={styles.achievementMedia}>
                      <Image src={resolveImageUrl(achievement.image, "program")} alt={achievement.title} fill className="cover" />
                      <span
                        className={cx(
                          styles.achievementBadge,
                          index % 3 === 1 && styles.achievementBadgeOrange,
                          index % 3 === 2 && styles.achievementBadgeGreen,
                        )}
                      >
                        {achievement.level}
                      </span>
                    </div>
                    <div className={styles.achievementCopy}>
                      <div className={styles.achievementIcon} aria-hidden="true">
                        {index % 3 === 0 ? "ST" : index % 3 === 1 ? "AW" : "MD"}
                      </div>
                      <div>
                        <h3>{achievement.title}</h3>
                        <p>{achievement.student_name}</p>
                        <p className="meta">
                          {achievement.field} - {achievement.year}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className={cx("section", styles.news)}>
        <div className="container">
          <div className={styles.newsStack}>
            <div className={styles.newsBlock}>
              <div className={cx(styles.sectionHeading, styles.newsBlockHeading)}>
                <SpotlightTitle as="h2">{frontendCopy.latestNewsTitle}</SpotlightTitle>
              </div>

              <div className={styles.newsGrid}>
                {featuredNews.map((news) => (
                  <Link key={news.id} href={`/${locale}/informasi`} className={styles.newsCard}>
                    <div className={styles.newsMedia}>
                      <Image src={resolveImageUrl(news.thumbnail, "news")} alt={news.title} fill className="cover" />
                    </div>
                    <div className={styles.newsCopy}>
                      <div className={styles.newsMeta}>
                        <span className={styles.newsDate}>{formatPublishedDate(news.published_at, locale, copy.publishedFallback)}</span>
                        <span className={styles.newsCategory}>{translateContentLabel(news.category, locale)}</span>
                      </div>
                      <h3>{news.title}</h3>
                      <p>{toExcerpt(news.content, 140)}</p>
                      <span className={styles.inlineLink}>
                        {frontendCopy.newsReadMore}
                        <span aria-hidden="true">-&gt;</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.newsBlock}>
              <div className={cx(styles.sectionHeading, styles.newsBlockHeading)}>
                <SpotlightTitle as="h2">{frontendCopy.articleTitle}</SpotlightTitle>
              </div>

              <div className={styles.newsGrid}>
                {articleCards.map((article) => (
                  <Link key={`article-${article.id}`} href={`/${locale}/informasi`} className={styles.newsCard}>
                    <div className={styles.newsMedia}>
                      <Image src={resolveImageUrl(article.thumbnail, "news")} alt={article.title} fill className="cover" />
                    </div>
                    <div className={styles.newsCopy}>
                      <div className={styles.newsMeta}>
                        <span className={styles.newsDate}>{formatPublishedDate(article.published_at, locale, copy.publishedFallback)}</span>
                        <span className={styles.newsCategory}>{translateContentLabel(article.category, locale)}</span>
                      </div>
                      <h3>{article.title}</h3>
                      <p>{toExcerpt(article.content, 140)}</p>
                      <span className={styles.inlineLink}>
                        {frontendCopy.newsReadMore}
                        <span aria-hidden="true">-&gt;</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.partners}>
        <div className="container">
          <div className={cx(styles.sectionHeading, styles.sectionHeadingCentered, styles.sectionHeadingCompact)}>
            <SpotlightTitle as="h3">{frontendCopy.partnersTitle}</SpotlightTitle>
          </div>
        </div>

        <div className={styles.partnersMarquee}>
          <div className={styles.partnersTrack}>
            {marqueePartners.map((partner, index) => (
              <article key={`${partner.abbr}-${index}`} className={styles.partnerChip}>
                <div className={styles.partnerMark} aria-hidden="true">
                  {partner.abbr}
                </div>
                <div>
                  <strong>{partner.name}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaPanel}>
            <div className={styles.locationLayout}>
              <div className={styles.locationInfo}>
                <h2>{campusTitle}</h2>
                <div className={styles.locationMeta}>
                  <p>{campusPhone}</p>
                  <p>{campusEmail}</p>
                  <p>{campusAddress}</p>
                </div>
              </div>

              <div className={styles.locationMapCard}>
                <a
                  href={mapsExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.mapOpenButton}
                >
                  Buka di Maps
                  <span aria-hidden="true">-&gt;</span>
                </a>
                <div className={styles.locationMap}>
                  <iframe
                    title="School Location Map"
                    src={mapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export async function generateHomeMetadata({
  params,
}: {
  params?: Promise<{ lang?: string }>;
}): Promise<Metadata> {
  const locale = resolveLocale((await params)?.lang);
  const data = await getHomePageDataSafe(undefined, locale, METADATA_FETCH_BEHAVIOR);
  const school = data.school_profile;
  const description = toExcerpt(
    data.hero_slides[0]?.subtitle ?? school.principal_excerpt ?? school.history,
    160,
    "Frontend Next.js tersinkron dengan backend Laravel sekolah.",
  );

  return buildPageMetadata({
    locale,
    title: school.school_name || "SMA ICMBS",
    description,
    image: data.hero_slides[0]?.image ?? school.logo ?? school.campus_image,
    keywords: ["SMA ICMBS", "sekolah", "boarding school"],
  });
}
