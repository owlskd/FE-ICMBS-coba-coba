import "server-only";

import {
  Achievement,
  Agenda,
  Alumni,
  AlumniCategoryStat,
  Announcement,
  Facility,
  Gallery,
  HeroSlide,
  LeadershipTraining,
  MklProgram,
  NavigationItem,
  NewsItem,
  SchoolProfile,
  SchoolVideo,
  StudentOrganization,
} from "@/lib/types";
import { type Locale } from "@/lib/i18n";
import { normalizePreviewToken } from "@/lib/preview";

const API_BASE_URL = process.env.LARAVEL_API_URL ?? "http://127.0.0.1:8000/api";
const API_ORIGIN = new URL(API_BASE_URL).origin;

export const DEFAULT_SCHOOL_PROFILE: SchoolProfile = {
  id: 0,
  school_name: "SMA ICMBS",
  history: null,
  vision: "",
  mission: "",
  address: "",
  phone: "",
  email: "",
  logo: null,
  campus_image: null,
  principal_name: null,
  principal_position: null,
  principal_photo: null,
  principal_excerpt: null,
  principal_greeting: null,
  social_media: {},
  hero_images: [],
};

export const DEFAULT_NAVIGATION: NavigationItem[] = [
  { label: "Beranda", href: "/" },
  {
    label: "Profil Sekolah",
    children: [
      { label: "Tentang", href: "/profil-sekolah" },
      { label: "Visi & Misi", href: "/profil-sekolah#visi-misi" },
      { label: "Sejarah", href: "/profil-sekolah#sejarah" },
      { label: "Video Sekolah", href: "/profil-sekolah#video-sekolah" },
      { label: "Fasilitas", href: "/informasi#galeri" },
    ],
  },
  {
    label: "Informasi",
    children: [
      { label: "Berita", href: "/informasi#berita" },
      { label: "Pengumuman", href: "/informasi#pengumuman" },
      { label: "Agenda", href: "/informasi#agenda" },
      { label: "Galeri & Fasilitas", href: "/informasi#galeri" },
    ],
  },
  {
    label: "Program Unggulan",
    children: [
      { label: "MKB - Karakter Belajar", href: "/program-unggulan#mkb" },
      { label: "MKS - Kompetensi Siswa", href: "/program-unggulan#mks" },
      { label: "MKL - Kreativitas & Literasi", href: "/program-unggulan#mkl" },
    ],
  },
  { label: "Profil Alumni", href: "/profil-alumni" },
  { label: "SPMB", href: "/spmb" },
  { label: "E-Saran", href: "/e-saran" },
];

type RequestCacheMode = {
  cache?: RequestCache;
  revalidate?: number;
};

type RequestBehavior = {
  timeoutMs?: number;
  logErrors?: boolean;
};

const DEFAULT_TIMEOUT_MS = 30_000;

async function getJson<T>(
  path: string,
  query?: Record<string, string | undefined>,
  cacheMode?: RequestCacheMode,
  behavior?: RequestBehavior,
): Promise<T> {
  const normalizedPath = path.replace(/^\/+/, "");
  const normalizedBase = API_BASE_URL.replace(/\/+$/, "");
  const url = new URL(`${normalizedBase}/${normalizedPath}`);

  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value) {
      url.searchParams.set(key, value);
    }
  });

  if (url.origin !== API_ORIGIN) {
    throw new Error("Cross-origin API fetch is not allowed.");
  }

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    redirect: "error",
    signal: AbortSignal.timeout(behavior?.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    cache: cacheMode?.cache,
    next: cacheMode?.revalidate === undefined ? undefined : { revalidate: cacheMode.revalidate },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${url.pathname} (${response.status})`);
  }

  const contentType = response.headers.get("content-type") ?? "";

  if (!contentType.toLowerCase().includes("application/json")) {
    throw new Error(`Unexpected API content type for ${url.pathname}: ${contentType || "unknown"}`);
  }

  return (await response.json()) as T;
}

async function getJsonOrFallback<T>(
  loader: () => Promise<T>,
  fallback: T,
  label: string,
  behavior?: RequestBehavior,
): Promise<T> {
  try {
    return await loader();
  } catch (error) {
    if (behavior?.logErrors !== false) {
      const errorName = error instanceof Error ? error.name : "";

      if (errorName === "TimeoutError" || errorName === "AbortError") {
        console.warn(`[api] ${label} timed out, using fallback`);
      } else {
        console.error(`[api] ${label} failed`, error);
      }
    }

    return fallback;
  }
}

export function getHomePageData(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  const token = normalizePreviewToken(previewToken);

  return getJson<{
    hero_slides: HeroSlide[];
    school_profile: SchoolProfile;
    latest_news: NewsItem[];
    featured_achievements: Achievement[];
    featured_facilities: Facility[];
    featured_alumni: Alumni[];
    featured_mkl_programs: MklProgram[];
  }>(
    token ? "/site/preview/home" : "/site/home",
    token ? { token, lang: locale } : { lang: locale },
    token ? { cache: "no-store" } : { revalidate: 0 },
    behavior,
  );
}

export function getHomePageDataSafe(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  return getJsonOrFallback(
    () => getHomePageData(previewToken, locale, behavior),
    {
      hero_slides: [],
      school_profile: DEFAULT_SCHOOL_PROFILE,
      latest_news: [],
      featured_achievements: [],
      featured_facilities: [],
      featured_alumni: [],
      featured_mkl_programs: [],
    },
    "home",
    behavior,
  );
}

export function getNavigationData(behavior?: RequestBehavior) {
  return getJson<{
    items: NavigationItem[];
  }>("/site/navigation", undefined, undefined, behavior);
}

export function getNavigationDataSafe(behavior?: RequestBehavior) {
  return getJsonOrFallback(
    () => getNavigationData(behavior),
    { items: DEFAULT_NAVIGATION },
    "navigation",
    behavior,
  );
}

export function getInformationPageData(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  const token = normalizePreviewToken(previewToken);

  return getJson<{
    news: NewsItem[];
    agendas: Agenda[];
    galleries: Gallery[];
    facilities: Facility[];
    announcements: Announcement[];
  }>(
    token ? "/site/preview/informasi" : "/site/informasi",
    token ? { token, lang: locale } : { lang: locale },
    token ? { cache: "no-store" } : undefined,
    behavior,
  );
}

export function getInformationPageDataSafe(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  return getJsonOrFallback(
    () => getInformationPageData(previewToken, locale, behavior),
    {
      news: [],
      agendas: [],
      galleries: [],
      facilities: [],
      announcements: [],
    },
    "information",
    behavior,
  );
}

export function getSelfDevelopmentPageData(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  const token = normalizePreviewToken(previewToken);

  return getJson<{
    mkl_programs: MklProgram[];
    achievements: Achievement[];
    organizations: StudentOrganization[];
    leadership_trainings: LeadershipTraining[];
  }>(
    token ? "/site/preview/program-unggulan" : "/site/program-unggulan",
    token ? { token, lang: locale } : { lang: locale },
    token ? { cache: "no-store" } : undefined,
    behavior,
  );
}

export function getSelfDevelopmentPageDataSafe(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  return getJsonOrFallback(
    () => getSelfDevelopmentPageData(previewToken, locale, behavior),
    {
      mkl_programs: [],
      achievements: [],
      organizations: [],
      leadership_trainings: [],
    },
    "self-development",
    behavior,
  );
}

export function getSchoolProfilePageData(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  const token = normalizePreviewToken(previewToken);

  return getJson<{
    profile: SchoolProfile;
    school_videos: SchoolVideo[];
  }>(
    token ? "/site/preview/profil-sekolah" : "/site/profil-sekolah",
    token ? { token, lang: locale } : { lang: locale },
    token ? { cache: "no-store" } : undefined,
    behavior,
  );
}

export function getSchoolProfilePageDataSafe(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  return getJsonOrFallback(
    () => getSchoolProfilePageData(previewToken, locale, behavior),
    {
      profile: DEFAULT_SCHOOL_PROFILE,
      school_videos: [],
    },
    "school-profile",
    behavior,
  );
}

export function getAlumniPageData(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  const token = normalizePreviewToken(previewToken);

  return getJson<{
    alumni: Alumni[];
    category_stats: AlumniCategoryStat[];
  }>(
    token ? "/site/preview/profil-alumni" : "/site/profil-alumni",
    token ? { token, lang: locale } : { lang: locale },
    token ? { cache: "no-store" } : undefined,
    behavior,
  );
}

export function getAlumniPageDataSafe(previewToken?: string, locale?: Locale, behavior?: RequestBehavior) {
  return getJsonOrFallback(
    () => getAlumniPageData(previewToken, locale, behavior),
    { alumni: [], category_stats: [] },
    "alumni-profile",
    behavior,
  );
}
