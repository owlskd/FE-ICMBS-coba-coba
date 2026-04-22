import type { Metadata } from "next";
import styles from "./page.module.css";
import { InformationTabs } from "@/components/information-tabs";
import { getInformationPageDataSafe } from "@/lib/api";
import { toExcerpt } from "@/lib/content";
import { resolveLocale, type Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/metadata";

const METADATA_FETCH_BEHAVIOR = { timeoutMs: 5_000, logErrors: false } as const;

export default async function InformationPage({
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
  const data = await getInformationPageDataSafe(previewToken, locale);
  const heroTitle = locale === "en" ? "School Information" : "Informasi Sekolah";
  const heroDescription =
    locale === "en"
      ? "Find the latest news, announcements, activity agenda, gallery, and school facilities in one public information page."
      : "Temukan berita terbaru, pengumuman, agenda kegiatan, galeri, dan fasilitas sekolah dalam satu halaman informasi publik.";

  return (
    <>
      <section className={cx("section", styles.hero)}>
        <div className={cx("container", styles.heroGrid)}>
          <div className={styles.heroCopy}>
            <p className="hero-kicker">{heroTitle}</p>
            <h1 className={styles.heroTitle}>{heroTitle}</h1>
            <p className={styles.heroDescription}>{heroDescription}</p>
            <div className={styles.statGrid}>
              <article className={styles.statCard}>
                <strong>{data.news.length}</strong>
                <span>{locale === "en" ? "Published news" : "Berita terbit"}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{data.announcements.length}</strong>
                <span>{locale === "en" ? "Announcements" : "Pengumuman"}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{data.agendas.length}</strong>
                <span>{locale === "en" ? "Agenda items" : "Agenda publik"}</span>
              </article>
              <article className={styles.statCard}>
                <strong>{data.galleries.length + data.facilities.length}</strong>
                <span>{locale === "en" ? "Visual collections" : "Koleksi visual"}</span>
              </article>
            </div>
          </div>

          <div className={styles.heroStack}>
            <article className={styles.highlightCard}>
              <p className="pill">{locale === "en" ? "Announcement Highlight" : "Sorotan Pengumuman"}</p>
              <h2>{data.announcements[0]?.title ?? heroTitle}</h2>
              <p>{toExcerpt(data.announcements[0]?.content, 180, heroDescription)}</p>
            </article>
            <article className={styles.highlightCard}>
              <p className="pill">{locale === "en" ? "Latest News" : "Berita Terbaru"}</p>
              <h2>{data.news[0]?.title ?? heroTitle}</h2>
              <p>{toExcerpt(data.news[0]?.content, 180, heroDescription)}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <InformationTabs
            news={data.news}
            announcements={data.announcements}
            agendas={data.agendas}
            galleries={data.galleries}
            facilities={data.facilities}
            lang={locale}
          />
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
  const data = await getInformationPageDataSafe(undefined, locale, METADATA_FETCH_BEHAVIOR);

  return buildPageMetadata({
    locale,
    pathname: "/informasi",
    title: "Informasi Sekolah",
    description: toExcerpt(
      data.announcements[0]?.content ?? data.news[0]?.content,
      160,
      "Informasi sekolah yang dipublikasikan dari backend admin.",
    ),
    image: data.news[0]?.thumbnail ?? data.galleries[0]?.images[0] ?? data.facilities[0]?.image,
    keywords: ["informasi sekolah", "berita sekolah", "agenda sekolah"],
  });
}
