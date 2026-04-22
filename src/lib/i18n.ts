import type { NavigationItem } from "@/lib/types";
import { sanitizeHref } from "@/lib/urls";

export const locales = ["id", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "id";

const navigationLabelMap: Record<string, Record<Locale, string>> = {
  Beranda: { id: "Beranda", en: "Home" },
  "Profil Sekolah": { id: "Profil Sekolah", en: "School Profile" },
  Tentang: { id: "Tentang", en: "About" },
  Informasi: { id: "Informasi", en: "Information" },
  "Program Unggulan": { id: "Program Unggulan", en: "Featured Programs" },
  "Profil Alumni": { id: "Profil Alumni", en: "Alumni Profile" },
  "E-Saran": { id: "E-Saran", en: "E-Suggestion" },
  SPMB: { id: "SPMB", en: "Admission" },
  Pengumuman: { id: "Pengumuman", en: "Announcements" },
  Sejarah: { id: "Sejarah", en: "History" },
  "Video Sekolah": { id: "Video Sekolah", en: "School Video" },
  "Galeri & Fasilitas": { id: "Galeri & Fasilitas", en: "Gallery & Facilities" },
  "MKB - Karakter Belajar": { id: "MKB - Karakter Belajar", en: "MKB - Learning Character" },
  "MKS - Kompetensi Siswa": { id: "MKS - Kompetensi Siswa", en: "MKS - Student Competency" },
  "MKL - Kreativitas & Literasi": { id: "MKL - Kreativitas & Literasi", en: "MKL - Creativity & Literacy" },
  "Sejarah Singkat": { id: "Sejarah Singkat", en: "Brief History" },
  "Sambutan Kepala Sekolah": { id: "Sambutan Kepala Sekolah", en: "Principal's Welcome" },
  "Visi & Misi": { id: "Visi & Misi", en: "Vision & Mission" },
  "Berita Terbaru": { id: "Berita Terbaru", en: "Latest News" },
  Agenda: { id: "Agenda", en: "Agenda" },
  Galeri: { id: "Galeri", en: "Gallery" },
  Fasilitas: { id: "Fasilitas", en: "Facilities" },
};

const contentLabelMap: Record<string, Record<Locale, string>> = {
  prestasi: { id: "Prestasi", en: "Achievement" },
  kegiatan: { id: "Kegiatan", en: "Activity" },
  akademik: { id: "Akademik", en: "Academic" },
  pengumuman: { id: "Pengumuman", en: "Announcement" },
  agenda: { id: "Agenda", en: "Agenda" },
  "agenda utama": { id: "Agenda Utama", en: "Main Agenda" },
  utama: { id: "Utama", en: "Primary" },
  terbaru: { id: "Terbaru", en: "Latest" },
  penting: { id: "Penting", en: "Important" },
  urgent: { id: "Urgent", en: "Urgent" },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function resolveLocale(value: string | null | undefined): Locale {
  return value && isLocale(value) ? value : defaultLocale;
}

export function prefixHref(href: string | undefined, locale: Locale): string | undefined {
  const sanitizedHref = sanitizeHref(href);

  if (!sanitizedHref) return undefined;
  if (
    sanitizedHref.startsWith("http://") ||
    sanitizedHref.startsWith("https://") ||
    sanitizedHref.startsWith("mailto:") ||
    sanitizedHref.startsWith("tel:")
  ) {
    return sanitizedHref;
  }

  const [pathPart, hashPart] = sanitizedHref.split("#");
  const normalizedPath = pathPart === "/" ? "" : pathPart.replace(/\/+$/, "");
  const prefixedPath = `/${locale}${normalizedPath}`;

  return hashPart ? `${prefixedPath}#${hashPart}` : prefixedPath || `/${locale}`;
}

export function stripLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);

  if (!segments.length || !isLocale(segments[0] ?? "")) {
    return pathname || "/";
  }

  const remainder = `/${segments.slice(1).join("/")}`;
  return remainder === "/" ? "/" : remainder.replace(/\/+$/, "") || "/";
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "id" ? "en" : "id";
}

export function getIntlLocale(locale: Locale): string {
  return locale === "en" ? "en-US" : "id-ID";
}

export function getLocaleSwitchLabel(locale: Locale): string {
  return locale === "id" ? "EN" : "ID";
}

export function translateLabel(label: string, locale: Locale): string {
  return navigationLabelMap[label]?.[locale] ?? label;
}

export function translateContentLabel(label: string | null | undefined, locale: Locale): string {
  if (!label) return "";

  const normalized = label.trim().toLowerCase().replace(/\s+/g, " ");
  return contentLabelMap[normalized]?.[locale] ?? label;
}

export function localizeNavigationItems(items: NavigationItem[], locale: Locale): NavigationItem[] {
  return items.map((item) => ({
    ...item,
    label: translateLabel(item.label, locale),
    href: prefixHref(item.href, locale),
    children: item.children ? localizeNavigationItems(item.children, locale) : undefined,
  }));
}

export function getFooterCopy(locale: Locale) {
  if (locale === "en") {
    return {
      tagline: "Insan Cendekia Mandiri",
      description:
        "SMA ICMBS builds a modern, educational, and visionary learning environment to prepare future global leaders.",
      navigationTitle: "Navigation",
      contactTitle: "Contact",
      channelsTitle: "Official Channels",
      noSocialText: "No social media links have been published yet.",
      bottomText: "All footer menus are active and can be adjusted from the current public page structure.",
    };
  }

  return {
    tagline: "Insan Cendekia Mandiri",
    description:
      "SMA ICMBS membangun ruang belajar yang modern, edukatif, dan visioner untuk menyiapkan calon pemimpin dunia.",
    navigationTitle: "Navigasi",
    contactTitle: "Kontak",
    channelsTitle: "Kanal Resmi",
    noSocialText: "Belum ada tautan media sosial yang dipublikasikan.",
    bottomText: "Semua menu footer aktif dan dapat disesuaikan dari struktur halaman publik yang dipakai saat ini.",
  };
}

export function getHeaderCopy(locale: Locale) {
  if (locale === "en") {
    return {
      brandAlt: "SMA ICMBS Insan Cendekia Mandiri",
      menuToggleLabel: "Open navigation menu",
      primaryNavigationLabel: "Primary navigation",
      mobileNavigationLabel: "Mobile navigation",
      switchLocaleLabel: "Switch to",
      alternateLocaleName: {
        en: "English",
        id: "Indonesian",
      },
      mobileLocaleLabel: {
        en: "English",
        id: "Bahasa Indonesia",
      },
    };
  }

  return {
    brandAlt: "SMA ICMBS Insan Cendekia Mandiri",
    menuToggleLabel: "Buka menu navigasi",
    primaryNavigationLabel: "Navigasi utama",
    mobileNavigationLabel: "Navigasi mobile",
    switchLocaleLabel: "Ganti ke",
    alternateLocaleName: {
      en: "Bahasa Inggris",
      id: "Bahasa Indonesia",
    },
    mobileLocaleLabel: {
      en: "English",
      id: "Bahasa Indonesia",
    },
  };
}
