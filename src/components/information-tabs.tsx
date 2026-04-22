"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import styles from "./information-tabs.module.css";
import { toExcerpt } from "@/lib/content";
import { getIntlLocale, translateContentLabel, type Locale } from "@/lib/i18n";
import { resolveImageUrl } from "@/lib/media";
import type { Agenda, Announcement, Facility, Gallery, NewsItem } from "@/lib/types";

type TabId = "berita" | "pengumuman" | "agenda" | "galeri";
const tabIds: TabId[] = ["berita", "pengumuman", "agenda", "galeri"];

function formatDate(date: string | null, locale: Locale): string {
  if (!date) return "-";

  return new Intl.DateTimeFormat(getIntlLocale(locale), {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

function getMonth(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(getIntlLocale(locale), { month: "short" }).format(new Date(date)).toUpperCase();
}

function getDay(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(getIntlLocale(locale), { day: "2-digit" }).format(new Date(date));
}

export function InformationTabs({
  news,
  announcements,
  agendas,
  galleries,
  facilities,
  lang = "id",
}: {
  news: NewsItem[];
  announcements: Announcement[];
  agendas: Agenda[];
  galleries: Gallery[];
  facilities: Facility[];
  lang?: Locale;
}) {
  const copy =
    lang === "en"
      ? {
          tabs: {
            berita: "Latest News",
            pengumuman: "Announcements",
            agenda: "Agenda",
            galeri: "Gallery & Facilities",
          },
          searchPlaceholder: "Search news by title, category, date, or content",
          searchLabel: "Search news",
          reset: "Reset",
          found: (count: number, query: string) => `${count} news items found for "${query}".`,
          available: (count: number) => `${count} news items available.`,
          newsEmptyTitle: "No news found",
          newsEmptyDescription: "Try a broader keyword or reset the search to view all news items.",
          announcementEmptyTitle: "No announcements yet",
          announcementEmptyDescription: "Announcements published from admin will appear in this tab.",
          agendaEmptyTitle: "No agenda yet",
          agendaEmptyDescription: "Published school schedules will appear here when available.",
          galleryCampusEyebrow: "Campus Documentation",
          galleryCampusTitle: "The school gallery appears fuller, tidier, and more alive.",
          galleryCampusDescription:
            "Activity documentation, learning spaces, and campus corners are arranged so the page does not feel empty when opened.",
          galleryCollectionEyebrow: "Photo Collection",
          galleryCollectionDescription: "Gallery photos are presented consistently and lightly for a better browsing experience.",
          galleryChip: "School Gallery",
          galleryFallbackDescription: "Documentation of the campus atmosphere and school facilities.",
          facilityPill: "Facility",
          facilityTitle: "Featured facilities are presented in the same visual flow as the gallery.",
          facilityDescription: "This section stays backend-driven while preserving the lighter visual browsing pattern from the legacy frontend.",
        }
      : {
          tabs: {
            berita: "Berita Terbaru",
            pengumuman: "Pengumuman",
            agenda: "Agenda",
            galeri: "Galeri & Fasilitas",
          },
          searchPlaceholder: "Cari berita berdasarkan judul, kategori, tanggal, atau isi berita",
          searchLabel: "Cari berita",
          reset: "Reset",
          found: (count: number, query: string) => `${count} berita ditemukan untuk "${query}".`,
          available: (count: number) => `${count} berita tersedia.`,
          newsEmptyTitle: "Berita tidak ditemukan",
          newsEmptyDescription: "Coba gunakan kata kunci lain yang lebih umum atau reset pencarian untuk melihat semua berita.",
          announcementEmptyTitle: "Belum ada pengumuman",
          announcementEmptyDescription: "Pengumuman yang dipublikasikan dari admin akan tampil di tab ini.",
          agendaEmptyTitle: "Belum ada agenda",
          agendaEmptyDescription: "Jadwal sekolah yang sudah dipublikasikan akan tampil di sini saat tersedia.",
          galleryCampusEyebrow: "Dokumentasi Kampus",
          galleryCampusTitle: "Galeri sekolah tampil lebih penuh, lebih rapi, dan lebih hidup.",
          galleryCampusDescription:
            "Dokumentasi kegiatan, suasana belajar, dan sudut kampus disusun agar halaman tidak terasa kosong saat dibuka.",
          galleryCollectionEyebrow: "Koleksi Foto",
          galleryCollectionDescription: "Foto galeri ditampilkan secara seragam dan ringan untuk pengalaman browsing yang lebih baik.",
          galleryChip: "Galeri Sekolah",
          galleryFallbackDescription: "Dokumentasi suasana dan fasilitas kampus sekolah.",
          facilityPill: "Fasilitas",
          facilityTitle: "Fasilitas unggulan ditampilkan dalam alur visual yang sama dengan galeri.",
          facilityDescription: "Section ini tetap berbasis data backend sambil mempertahankan pola browsing visual yang ringan dari frontend lama.",
        };

  const tabs: { id: TabId; label: string }[] = [
    { id: "berita", label: copy.tabs.berita },
    { id: "pengumuman", label: copy.tabs.pengumuman },
    { id: "agenda", label: copy.tabs.agenda },
    { id: "galeri", label: copy.tabs.galeri },
  ];

  const [activeTab, setActiveTab] = useState<TabId>("berita");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const syncTabFromHash = () => {
      const hash = window.location.hash.replace("#", "");

      if (tabIds.includes(hash as TabId)) {
        setActiveTab(hash as TabId);
      }
    };

    syncTabFromHash();
    window.addEventListener("hashchange", syncTabFromHash);

    return () => window.removeEventListener("hashchange", syncTabFromHash);
  }, []);

  const filteredNews = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    if (!normalized) {
      return news;
    }

    return news.filter((item) =>
      [item.title, item.category, item.content, formatDate(item.published_at, lang)]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [lang, news, query]);

  return (
    <div className="info-shell">
      <div className="info-tabbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`info-tab ${activeTab === tab.id ? "is-active" : ""}`}
            onClick={() => {
              setActiveTab(tab.id);
              window.history.replaceState(null, "", `#${tab.id}`);
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "berita" ? (
        <section id="berita" className="info-section section-anchor">
          <div className={styles.searchShell}>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className={styles.searchInput}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchLabel}
            />
            {query ? (
              <button type="button" className="button button-secondary" onClick={() => setQuery("")}>
                {copy.reset}
              </button>
            ) : null}
          </div>
          <p className={styles.searchResult}>
            {query ? copy.found(filteredNews.length, query.trim()) : copy.available(news.length)}
          </p>

          <div className={styles.newsList}>
            {filteredNews.map((item) => (
              <article key={item.id} className={styles.newsRowCard}>
                <div className={styles.newsRowMedia}>
                  <Image src={resolveImageUrl(item.thumbnail, "news")} alt={item.title} fill className="cover" />
                  <span className={styles.newsRowBadge}>{translateContentLabel(item.category, lang)}</span>
                </div>
                <div className={styles.newsRowCopy}>
                  <p className="meta">{formatDate(item.published_at, lang)}</p>
                  <h3>{item.title}</h3>
                  <p>{toExcerpt(item.content, 260)}</p>
                </div>
              </article>
            ))}

            {!filteredNews.length ? (
              <EmptyState title={copy.newsEmptyTitle}>{copy.newsEmptyDescription}</EmptyState>
            ) : null}
          </div>
        </section>
      ) : null}

      {activeTab === "pengumuman" ? (
        <section id="pengumuman" className="info-section section-anchor">
          <div className={styles.newsList}>
            {announcements.map((item) => (
              <article key={item.id} className={styles.newsRowCard}>
                <div className={styles.newsRowCopy}>
                  <div className={styles.agendaMeta}>
                    <span className={styles.agendaStatus}>{translateContentLabel(item.priority, lang)}</span>
                    <span className="meta">{formatDate(item.published_at, lang)}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{toExcerpt(item.content, 260)}</p>
                </div>
              </article>
            ))}

            {!announcements.length ? (
              <EmptyState title={copy.announcementEmptyTitle}>{copy.announcementEmptyDescription}</EmptyState>
            ) : null}
          </div>
        </section>
      ) : null}

      {activeTab === "agenda" ? (
        <section id="agenda" className="info-section section-anchor">
          <div className={styles.agendaStack}>
            {agendas.map((agenda) => (
              <article key={agenda.id} className={styles.agendaCard}>
                <div className={styles.agendaTimelineDot} />
                <div className={styles.agendaDateBox}>
                  <span>{getMonth(agenda.start_date, lang)}</span>
                  <strong>{getDay(agenda.start_date, lang)}</strong>
                </div>
                <div className={styles.agendaCopy}>
                  <div className={styles.agendaMeta}>
                    <span className={styles.agendaStatus}>{translateContentLabel(agenda.status, lang)}</span>
                    <p>
                      {formatDate(agenda.start_date, lang)}
                      {agenda.end_date ? ` - ${formatDate(agenda.end_date, lang)}` : ""}
                    </p>
                  </div>
                  <h3>{agenda.title}</h3>
                  <p>{agenda.location}</p>
                  {agenda.summary ? <p>{agenda.summary}</p> : null}
                </div>
              </article>
            ))}

            {!agendas.length ? (
              <EmptyState title={copy.agendaEmptyTitle}>{copy.agendaEmptyDescription}</EmptyState>
            ) : null}
          </div>
        </section>
      ) : null}

      {activeTab === "galeri" ? (
        <section id="galeri" className="info-section section-anchor">
          <div className={styles.gallerySummaryGrid}>
            <article className="card">
              <p className="eyebrow">{copy.galleryCampusEyebrow}</p>
              <h3>{copy.galleryCampusTitle}</h3>
              <p>{copy.galleryCampusDescription}</p>
            </article>
            <article className="card">
              <p className="eyebrow">{copy.galleryCollectionEyebrow}</p>
              <h3 className={styles.galleryCount}>{galleries.length}</h3>
              <p>{copy.galleryCollectionDescription}</p>
            </article>
          </div>

          <div className={styles.galleryGrid}>
            {galleries.map((gallery) => (
              <article key={gallery.id} className={styles.galleryCard}>
                <div className={styles.galleryCardMedia}>
                  <Image src={resolveImageUrl(gallery.images[0], "gallery")} alt={gallery.title} fill className="cover" />
                </div>
                <div className={styles.galleryCardOverlay}>
                  <span className="promo-chip">{copy.galleryChip}</span>
                  <h3>{gallery.title}</h3>
                  <p>{toExcerpt(gallery.description, 140, copy.galleryFallbackDescription)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className={styles.gallerySummaryGrid}>
            <article className="card">
              <p className="eyebrow">{copy.facilityPill}</p>
              <h3>{copy.facilityTitle}</h3>
              <p>{copy.facilityDescription}</p>
            </article>
            <article className="card">
              <p className="eyebrow">{copy.facilityPill}</p>
              <h3 className={styles.galleryCount}>{facilities.length}</h3>
              <p>{copy.galleryCollectionDescription}</p>
            </article>
          </div>

          <div className={styles.facilityGrid}>
            {facilities.map((facility) => (
              <article key={facility.id} className={styles.facilityCard}>
                <div className={`thumb ${styles.facilityThumb}`}>
                  <Image src={resolveImageUrl(facility.image, "facility")} alt={facility.name} fill className="cover" />
                </div>
                <div className={styles.facilityCopy}>
                  <span className="pill">{copy.facilityPill}</span>
                  <h3>{facility.name}</h3>
                  <p>{toExcerpt(facility.description, 180)}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
