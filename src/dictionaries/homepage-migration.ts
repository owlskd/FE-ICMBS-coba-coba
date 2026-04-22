import { type Locale } from "@/lib/i18n";

export type FrontendHomeCopy = {
  heroLabel: string;
  heroSecondary: string;
  /** Section eyebrow shown above the heading */
  programEyebrow: string;
  /** Main heading for the 3-pillar program section */
  programTitle: string;
  programSubtitle: string;
  /** Labels for each program card (title & description) */
  programs: {
    mkb: { title: string; description: string };
    mks: { title: string; description: string };
    mkl: { title: string; description: string };
  };
  alumniTitle: string;
  alumniSubtitle: string;
  totalAlumniLabel: string;
  topUniversityDestinationsTitle: string;
  galleryTitle: string;
  galleryCta: string;
  achievementsTitle: string;
  newsTitle: string;
  latestNewsTitle: string;
  latestNewsDescription: string;
  articleTitle: string;
  articleDescription: string;
  newsReadMore: string;
  partnersTitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
  ctaButton: string;
};

const FRONTEND_HOME_COPY: Record<Locale, FrontendHomeCopy> = {
  id: {
    heroLabel: "SELAMAT DATANG DI SMA ICMBS",
    heroSecondary: "Daftar Sekarang",
    programEyebrow: "",
    programTitle: "Program Unggulan",
    programSubtitle: "Tiga pilar utama pendidikan di ICMBS untuk membentuk siswa yang unggul.",
    programs: {
      mkb: {
        title: "MKB - Membangun Karakter Belajar",
        description:
          "Program pembentukan karakter melalui kegiatan struktural seperti Morning Greeting, Qur\u2019an Hour, dan pembiasaan disiplin boarding school.",
      },
      mks: {
        title: "MKS - Membangun Kompetensi Siswa",
        description:
          "Pengembangan kompetensi akademik dan non-akademik melalui ekstrakurikuler unggulan seperti robotik, debat, dan olahraga.",
      },
      mkl: {
        title: "MKL - Membangun Kreativitas \u0026 Literasi",
        description:
          "Program literasi dan kreativitas yang mencakup klub literasi, seni, kewirausahaan, dan inovasi teknologi.",
      },
    },
    alumniTitle: "Jejak Alumni Kami",
    alumniSubtitle: "Lulusan ICMBS tersebar di berbagai perguruan tinggi dan industri nasional maupun internasional.",
    totalAlumniLabel: "Total Alumni",
    topUniversityDestinationsTitle: "Top Universitas Tujuan",
    galleryTitle: "Galeri & Fasilitas",
    galleryCta: "Lihat Semua",
    achievementsTitle: "Prestasi Gemilang",
    newsTitle: "Berita & Artikel Terbaru",
    latestNewsTitle: "Berita Terbaru",
    latestNewsDescription: "Publikasi terbaru dari sekolah ditampilkan lebih dulu agar informasi utama cepat terbaca.",
    articleTitle: "Artikel",
    articleDescription: "Artikel memakai konten publik backend yang sama, tetapi ditampilkan sebagai blok terpisah agar struktur halaman lebih jelas.",
    newsReadMore: "Baca selengkapnya",
    partnersTitle: "Dipercaya oleh lembaga ternama",
    ctaTitle: "Pendaftaran Siswa Baru Telah Dibuka!",
    ctaSubtitle: "Raih kesempatan untuk bergabung dengan keluarga besar ICMBS. Pendaftaran gelombang 1 terbatas.",
    ctaButton: "Daftar Sekarang",
  },
  en: {
    heroLabel: "WELCOME TO SMA ICMBS",
    heroSecondary: "Register Now",
    programEyebrow: "",
    programTitle: "Signature Programs",
    programSubtitle: "Three core pillars of education at ICMBS to shape excellent students.",
    programs: {
      mkb: {
        title: "MKB - Building Learning Character",
        description:
          "Character building through structured activities like Morning Greeting, Qur\u2019an Hour, and boarding-school discipline habits.",
      },
      mks: {
        title: "MKS - Building Student Competence",
        description:
          "Academic and non-academic competency development through extracurricular activities such as robotics, debate, and sports.",
      },
      mkl: {
        title: "MKL - Building Creativity \u0026 Literacy",
        description:
          "Literacy and creativity programs encompassing literature clubs, arts, entrepreneurship, and technology innovation.",
      },
    },
    alumniTitle: "Our Alumni Network",
    alumniSubtitle: "ICMBS graduates are spread across national and international universities and industries.",
    totalAlumniLabel: "Total Alumni",
    topUniversityDestinationsTitle: "Top University Destinations",
    galleryTitle: "Gallery & Facilities",
    galleryCta: "View All",
    achievementsTitle: "Brilliant Achievements",
    newsTitle: "Latest News & Articles",
    latestNewsTitle: "Latest News",
    latestNewsDescription: "The newest school updates appear first so the primary information is easier to scan.",
    articleTitle: "Articles",
    articleDescription: "Articles reuse the same public backend content, but are separated into their own block for clearer page structure.",
    newsReadMore: "Read more",
    partnersTitle: "Trusted by renowned institutions",
    ctaTitle: "New Student Registration is Now Open!",
    ctaSubtitle: "Seize the opportunity to join the ICMBS family. Wave 1 registration is limited.",
    ctaButton: "Register Now",
  },
};

export function getFrontendHomeCopy(locale: Locale): FrontendHomeCopy {
  return FRONTEND_HOME_COPY[locale];
}
