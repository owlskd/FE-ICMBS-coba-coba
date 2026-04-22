import { type Locale } from "@/lib/i18n";

export type SiteDictionary = {
  whatsapp: {
    ariaLabel: string;
    label: string;
  };
  home: {
    publishedFallback: string;
    fallbackKicker: string;
    fallbackTagline: string;
    heroSummaryFallback: string;
    institutionEyebrow: string;
    profileIntroFallback: string;
    viewFullProfile: string;
    explorePrograms: string;
    portfolioPill: string;
    news: {
      eyebrow: string;
      title: string;
    };
    articles: {
      eyebrow: string;
      title: string;
    };
    categories: {
      stateUniversity: string;
      privateUniversity: string;
      serviceCollege: string;
      training: string;
      internationalUniversity: string;
      entrepreneur: string;
    };
    metrics: {
      focus: { pill: string; title: string; description: string };
      alumni: { pill: string; description: string };
      info: { pill: string; description: string };
    };
    pillars: {
      eyebrow: string;
      title: string;
      programs: {
        mkb: { subtitle: string; description: string };
        mks: { subtitle: string; description: string };
        mkl: { subtitle: string; description: string };
      };
    };
    alumni: {
      eyebrow: string;
      title: string;
      summaryTitle: string;
      summaryDescription: string;
      testimonialTitle: string;
      testimonialFallback: string;
      testimonialNameFallback: string;
    };
    partners: {
      eyebrow: string;
      title: string;
      description: string;
      items: Array<{
        name: string;
        abbr: string;
      }>;
      labels: {
        foundation: string;
        university: string;
        industry: string;
        dormitory: string;
      };
    };
    achievements: {
      eyebrow: string;
      title: string;
      description: string;
    };
    gallery: {
      eyebrow: string;
      title: string;
      description: string;
      videoPill: string;
      videoTitle: string;
      videoDescription: string;
      openVideo: string;
      facilityPill: string;
      galleryAlt: string;
    };
    heroQuickLinks: Array<{
      title: string;
      description: string;
      href: string;
      icon: string;
    }>;
  };
  schoolProfile: {
    history: {
      eyebrow: string;
      title: string;
      heading: string;
      paragraphTwo: string;
      paragraphThree: string;
      mediaTitle: string;
      mediaDescription: string;
    };
    greeting: {
      eyebrow: string;
      title: string;
      positionFallback: string;
      heading: string;
    };
    visionMission: {
      eyebrow: string;
      title: string;
      vision: string;
      mission: string;
    };
    staff: {
      eyebrow: string;
      title: string;
      description: string;
      teacher: string;
      staff: string;
      fallbackBio: string;
    };
    video: {
      eyebrow: string;
      title: string;
      description: string;
      openVideo: string;
    };
  };
  information: {
    dateFallback: string;
    news: {
      eyebrow: string;
      title: string;
      description: string;
    };
    agenda: {
      eyebrow: string;
      title: string;
      description: string;
      monthFallback: string;
      dayFallback: string;
      summaryFallback: string;
    };
    media: {
      eyebrow: string;
      title: string;
      description: string;
      facilityPill: string;
      facilityTitle: string;
      facilityDescription: string;
      facilityBadge: string;
    };
    articles: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };
  featuredPrograms: {
    hero: {
      kicker: string;
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      stats: {
        mkb: string;
        mks: string;
        mkl: string;
        pillars: string;
      };
      spotlightPill: string;
      spotlightFallbackTitle: string;
      spotlightFallbackDescription: string;
      spotlightOrganizationLabel: string;
      spotlightOrganizationFallback: string;
      spotlightProgramLabel: string;
      spotlightProgramFallback: string;
      mediaChip: string;
      mediaFallbackTitle: string;
      mediaFallbackDescription: string;
    };
    mkb: {
      eyebrow: string;
      title: string;
      description: string;
      organizationPill: string;
      organizationFallbackTitle: string;
      organizationFallbackDescription: string;
      period: string;
      leader: string;
      viceLeader: string;
      trainingPill: string;
      trainingFallbackTitle: string;
      trainingFallbackDescription: string;
      schedule: string;
      location: string;
      participants: string;
      participantsSuffix: string;
    };
    mks: {
      eyebrow: string;
      title: string;
      description: string;
    };
    mkl: {
      eyebrow: string;
      title: string;
      description: string;
    };
  };
  alumni: {
    hero: {
      kicker: string;
      title: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
      stats: {
        profiles: string;
        universities: string;
        workplaces: string;
        yearRange: string;
      };
      spotlightPill: string;
      spotlightFallbackTitle: string;
      spotlightFallbackDescription: string;
      graduation: string;
      major: string;
      study: string;
      mediaChip: string;
      mediaFallbackTitle: string;
      mediaFallbackDescription: string;
    };
    list: {
      eyebrow: string;
      title: string;
      description: string;
      badgePrefix: string;
      fallbackProfile: string;
    };
    study: {
      eyebrow: string;
      title: string;
      description: string;
      cardDescription: string;
      emptyTitle: string;
      emptyDescription: string;
    };
    career: {
      eyebrow: string;
      title: string;
      description: string;
      pill: string;
      cardDescription: string;
      emptyTitle: string;
      emptyDescription: string;
    };
    testimonial: {
      eyebrow: string;
      title: string;
      description: string;
      badgePrefix: string;
      emptyTitle: string;
      emptyDescription: string;
    };
    cta: {
      eyebrow: string;
      title: string;
      description: string;
      button: string;
    };
  };
  spmb: {
    steps: string[];
    eyebrow: string;
    title: string;
    description: string;
    primaryPill: string;
    primaryTitle: string;
    primaryDescription: string;
    primaryButton: string;
    stepsPill: string;
    stepsTitle: string;
  };
  eSuggestion: {
    eyebrow: string;
    title: string;
    description: string;
    formTitle: string;
    formDescription: string;
    formButton: string;
    quickTitle: string;
    quickDescription: string;
    quickButton: string;
  };
};

const dictionaries: Record<Locale, SiteDictionary> = {
  id: {
    whatsapp: {
      ariaLabel: "Hubungi sekolah melalui WhatsApp",
      label: "WhatsApp",
    },
    home: {
      publishedFallback: "Publikasi sekolah",
      fallbackKicker: "Di Bawah Naungan Yayasan Yatim Mandiri",
      fallbackTagline: "Sekolah Calon Pemimpin",
      heroSummaryFallback: "Sekolah berasrama yang menumbuhkan karakter, kompetensi, kreativitas, dan literasi siswa secara terarah.",
      institutionEyebrow: "Profil Institusi",
      profileIntroFallback:
        "Sekolah berasrama yang menyeimbangkan pembinaan akademik, karakter, kepemimpinan, dan orientasi masa depan siswa.",
      viewFullProfile: "Lihat Profil Lengkap",
      explorePrograms: "Jelajahi Program",
      portfolioPill: "Portofolio Alumni",
      news: {
        eyebrow: "Berita Terbaru",
        title: "Informasi sekolah yang paling baru dipublikasikan",
      },
      articles: {
        eyebrow: "Artikel SMA ICMBs",
        title: "Bacaan pilihan sebelum menuju footer",
      },
      categories: {
        stateUniversity: "PTN",
        privateUniversity: "PTS",
        serviceCollege: "Kedinasan",
        training: "Diklat",
        internationalUniversity: "PTLN",
        entrepreneur: "Wirausahawan",
      },
      metrics: {
        focus: {
          pill: "Fokus Pembinaan",
          title: "3 Pilar",
          description: "Karakter, kompetensi, dan kreativitas menjadi fondasi jalur pembinaan siswa.",
        },
        alumni: {
          pill: "Jejak Alumni",
          description: "Data alumni tampil sebagai bukti kesinambungan pendidikan dan arah lanjutan lulusan.",
        },
        info: {
          pill: "Informasi",
          description: "Kanal publik sekolah terus diperbarui lewat berita, agenda, galeri, dan pengumuman.",
        },
      },
      pillars: {
        eyebrow: "MKB • MKS • MKL",
        title: "Tiga pilar pembinaan siswa SMA ICMBs",
        programs: {
          mkb: {
            subtitle: "Membangun Karakter Belajar",
            description:
              "Pembiasaan adab, disiplin, dan budaya belajar yang konsisten untuk membentuk fondasi karakter siswa.",
          },
          mks: {
            subtitle: "Membangun Kompetensi Siswa",
            description:
              "Penguatan akademik dan kepemimpinan melalui pembelajaran terstruktur, pembinaan prestasi, dan pendampingan intensif.",
          },
          mkl: {
            subtitle: "Membangun Kreativitas dan Literasi",
            description:
              "Ruang tumbuh bagi kreativitas, komunikasi, dan literasi agar siswa siap membaca peluang dunia yang lebih luas.",
          },
        },
      },
      alumni: {
        eyebrow: "Sebaran Alumni",
        title: "Jejak alumni yang tersebar di berbagai jalur lanjutan",
        summaryTitle: "Distribusi ini dibangun dari data pendidikan lanjut, pekerjaan, dan jejak profesional alumni.",
        summaryDescription:
          "Tampilan ini membantu calon siswa dan orang tua membaca arah pembinaan sekolah secara lebih konkret, bukan hanya lewat klaim naratif.",
        testimonialTitle: "Testimoni Alumni",
        testimonialFallback:
          "Alumni SMA ICMBs menjadi bukti kesinambungan pembinaan akademik, karakter, dan visi kepemimpinan.",
        testimonialNameFallback: "Alumni SMA ICMBs",
      },
      partners: {
        eyebrow: "Kerjasama",
        title: "Kolaborasi yang mendukung pembinaan siswa",
        description: "Mendukung ekosistem pembinaan, jejaring, dan penguatan pengalaman belajar siswa.",
        items: [
          { name: "Universitas Indonesia", abbr: "UI" },
          { name: "Institut Teknologi Bandung", abbr: "ITB" },
          { name: "Universitas Gadjah Mada", abbr: "UGM" },
          { name: "Universitas Airlangga", abbr: "UNAIR" },
        ],
        labels: {
          foundation: "Yayasan Yatim Mandiri",
          university: "Mitra Perguruan Tinggi Negeri",
          industry: "Dunia Usaha dan Industri",
          dormitory: "Mitra Asrama dan Pembinaan",
        },
      },
      achievements: {
        eyebrow: "Prestasi Siswa",
        title: "Pencapaian terbaru yang ditampilkan dari backend sekolah",
        description: "Section ini membaca data prestasi unggulan dari admin, sementara gaya kartu dan penekanan visual tetap dikelola di frontend.",
      },
      gallery: {
        eyebrow: "Galeri & Fasilitas",
        title: "Ruang belajar, dokumentasi kegiatan, dan room tour sekolah",
        description: "Galeri dan fasilitas digabung agar informasi visual sekolah lebih padat, modern, dan mudah dijelajahi.",
        videoPill: "Video Room Tour",
        videoTitle: "Room Tour SMA ICMBs",
        videoDescription: "Lihat suasana belajar dan fasilitas utama sekolah dari video resmi.",
        openVideo: "Buka Video",
        facilityPill: "Fasilitas",
        galleryAlt: "Galeri sekolah",
      },
      heroQuickLinks: [
        {
          title: "Informasi SPMB",
          description: "Jalur pendaftaran dan alur seleksi terbaru.",
          href: "/spmb",
          icon: "SP",
        },
        {
          title: "Program Unggulan",
          description: "MKB, MKS, dan MKL sebagai pilar pembinaan siswa.",
          href: "/program-unggulan",
          icon: "PU",
        },
        {
          title: "Profil Alumni",
          description: "Jejak lulusan dan arah lanjutan mereka.",
          href: "/profil-alumni",
          icon: "AL",
        },
      ],
    },
    schoolProfile: {
      history: {
        eyebrow: "Profil Sekolah",
        title: "Sejarah singkat dan lingkungan sekolah",
        heading: "Sejarah Singkat",
        paragraphTwo:
          "Sekolah ini berkembang dengan fokus pada akademik, karakter, program kepemimpinan, dan pembinaan keasramaan agar tetap relevan dengan kebutuhan generasi masa kini.",
        paragraphThree:
          "Dukungan fasilitas yang terus tumbuh dan kolaborasi seluruh sivitas sekolah menjadi fondasi utama pengembangan lingkungan belajar yang kuat.",
        mediaTitle: "Lingkungan Sekolah",
        mediaDescription: "Area belajar yang nyaman, tertata, dan mendukung pengembangan akademik maupun karakter siswa.",
      },
      greeting: {
        eyebrow: "Sambutan",
        title: "Sambutan kepala sekolah",
        positionFallback: "Kepala Sekolah",
        heading: "Sambutan Kepala Sekolah",
      },
      visionMission: {
        eyebrow: "Visi & Misi",
        title: "Arah pendidikan sekolah",
        vision: "Visi",
        mission: "Misi",
      },
      staff: {
        eyebrow: "Guru & Tendik",
        title: "Tim pendidik dan tenaga kependidikan sekolah",
        description:
          "Bagian ini membaca langsung profil guru dan tendik aktif dari backend, sehingga halaman pratinjau dan frontend memakai pola data yang sama.",
        teacher: "Guru",
        staff: "Tendik",
        fallbackBio: "Profil singkat tenaga pendidik dan kependidikan sekolah.",
      },
      video: {
        eyebrow: "Video Sekolah",
        title: "Video pengenalan dan publikasi sekolah",
        description: "Video tetap dibuka ke sumber resmi dan tidak di-embed sembarangan di luar allowlist CSP.",
        openVideo: "Buka video",
      },
    },
    information: {
      dateFallback: "-",
      news: {
        eyebrow: "Berita",
        title: "Berita sekolah yang dipublikasikan terbaru",
        description: "Semua berita di bawah ini dibaca dari backend dan otomatis dipakai juga untuk blok artikel.",
      },
      agenda: {
        eyebrow: "Agenda",
        title: "Agenda kegiatan yang sedang dan akan berjalan",
        description: "Agenda publik tampil langsung dari data backend yang sudah ditandai tayang di website.",
        monthFallback: "Agenda",
        dayFallback: "-",
        summaryFallback: "Agenda sekolah yang dipublikasikan untuk kanal informasi publik.",
      },
      media: {
        eyebrow: "Informasi",
        title: "Galeri, fasilitas, dan artikel sekolah",
        description: "Halaman informasi dirapikan agar fokus pada konten visual kampus dan artikel yang mudah dibaca.",
        facilityPill: "Fasilitas Unggulan",
        facilityTitle: "Fasilitas sekolah tampil dalam satu ruang bersama galeri.",
        facilityDescription: "Ringkas, visual, dan tetap mudah diperbarui dari backend.",
        facilityBadge: "Fasilitas",
      },
      articles: {
        eyebrow: "Artikel Guru",
        title: "Konten edukatif yang dipublikasikan sekolah",
        description:
          "Saat ini artikel guru memakai konten publik yang tersedia di sistem, sehingga halaman tetap bisa jalan tanpa model backend tambahan.",
      },
    },
    featuredPrograms: {
      hero: {
        kicker: "MKB • MKS • MKL",
        title: "Tiga pilar pembinaan siswa: MKB, MKS, dan MKL.",
        description:
          "Halaman ini menampilkan tiga jalur pembinaan sekolah yang dibaca langsung dari backend: membangun karakter belajar, membangun kompetensi siswa, dan membangun kreativitas serta literasi.",
        primaryCta: "Lihat Tiga Pilar",
        secondaryCta: "Informasi SPMB",
        stats: {
          mkb: "MKB: karakter belajar dan kepemimpinan",
          mks: "MKS: kompetensi dan prestasi siswa",
          mkl: "MKL: kreativitas dan literasi aktif",
          pillars: "Pilar utama pembinaan siswa",
        },
        spotlightPill: "Sorotan MKB",
        spotlightFallbackTitle: "Membangun Karakter Belajar",
        spotlightFallbackDescription:
          "Karakter belajar dibangun melalui pembiasaan, organisasi, disiplin, dan pengalaman kepemimpinan siswa.",
        spotlightOrganizationLabel: "Organisasi",
        spotlightOrganizationFallback: "Organisasi siswa dan pembinaan belajar",
        spotlightProgramLabel: "Program",
        spotlightProgramFallback: "Latihan kepemimpinan dan pembiasaan karakter",
        mediaChip: "Tiga Pilar Pembinaan",
        mediaFallbackTitle: "MKB, MKS, dan MKL",
        mediaFallbackDescription:
          "Pembinaan sekolah diarahkan untuk membentuk karakter, kompetensi, dan kreativitas siswa secara seimbang.",
      },
      mkb: {
        eyebrow: "MKB",
        title: "Membangun Karakter Belajar",
        description:
          "Pilar ini memadukan pembinaan karakter, organisasi siswa, dan latihan kepemimpinan sebagai fondasi kebiasaan belajar yang kuat.",
        organizationPill: "Organisasi Siswa",
        organizationFallbackTitle: "Pembinaan Organisasi Siswa",
        organizationFallbackDescription:
          "Organisasi siswa menjadi ruang latihan tanggung jawab, koordinasi, disiplin, dan budaya belajar bersama.",
        period: "Periode",
        leader: "Ketua",
        viceLeader: "Wakil Ketua",
        trainingPill: "Latihan Kepemimpinan",
        trainingFallbackTitle: "Pembiasaan Karakter dan Kepemimpinan",
        trainingFallbackDescription:
          "Program kepemimpinan membantu siswa membangun disiplin, kerja tim, dan kesiapan mengambil keputusan.",
        schedule: "Waktu",
        location: "Lokasi",
        participants: "Peserta",
        participantsSuffix: "siswa",
      },
      mks: {
        eyebrow: "MKS",
        title: "Membangun Kompetensi Siswa",
        description:
          "Pilar ini menampilkan prestasi dan pencapaian siswa sebagai hasil pembinaan akademik, fokus, dan penguatan kemampuan.",
      },
      mkl: {
        eyebrow: "MKL",
        title: "Membangun Kreativitas dan Literasi",
        description:
          "Pilar ini memperlihatkan ruang tumbuh siswa melalui program MKL, eksplorasi minat, ekspresi, dan pembiasaan literasi.",
      },
    },
    alumni: {
      hero: {
        kicker: "Profil Alumni",
        title: "Jejak lulusan yang tetap terhubung dengan sekolah.",
        description:
          "Halaman ini menampilkan alumni unggulan langsung dari backend Laravel, termasuk data studi lanjut, pekerjaan saat ini, capaian, dan testimoni yang sudah dipublikasikan.",
        primaryCta: "Lihat alumni",
        secondaryCta: "Lihat testimoni",
        stats: {
          profiles: "Profil alumni unggulan",
          universities: "Tujuan studi lanjut tercatat",
          workplaces: "Instansi atau tempat berkarya",
          yearRange: "Rentang tahun kelulusan",
        },
        spotlightPill: "Sorotan Alumni",
        spotlightFallbackTitle: "Alumni SMA ICMBS",
        spotlightFallbackDescription:
          "Profil alumni ditampilkan dari data resmi sekolah dan dipakai sebagai inspirasi untuk siswa aktif.",
        graduation: "Kelulusan",
        major: "Jurusan",
        study: "Studi lanjut",
        mediaChip: "Alumni Unggulan",
        mediaFallbackTitle: "Jaringan Alumni Sekolah",
        mediaFallbackDescription:
          "Kisah alumni membantu memperlihatkan kesinambungan pembinaan sekolah dari masa belajar hingga tahap berikutnya.",
      },
      list: {
        eyebrow: "Daftar Alumni",
        title: "Profil lulusan yang tampil di halaman publik",
        description: "Seluruh kartu alumni di bawah ini dibaca dari endpoint Laravel dan tidak diisi hardcode di frontend.",
        badgePrefix: "Lulusan",
        fallbackProfile: "Profil alumni sekolah",
      },
      study: {
        eyebrow: "Studi Lanjut",
        title: "Perguruan tinggi yang tercatat dari profil alumni",
        description: "Daftar ini dirangkum dari field studi lanjut alumni yang tersedia di backend saat ini.",
        cardDescription: "Tujuan studi lanjut alumni yang sudah dipublikasikan sekolah.",
        emptyTitle: "Data perguruan tinggi belum tersedia",
        emptyDescription: "Tambahkan `higher_education` di backend untuk menampilkan tujuan studi lanjut alumni.",
      },
      career: {
        eyebrow: "Jejak Karier",
        title: "Instansi atau tempat alumni berkarya",
        description: "Ringkasan ini memanfaatkan data perusahaan atau instansi yang sudah terisi pada profil alumni.",
        pill: "Karier Alumni",
        cardDescription: "Instansi ini muncul pada profil alumni yang ditandai tampil di halaman publik.",
        emptyTitle: "Data tempat berkarya belum tersedia",
        emptyDescription: "Isi field `company` di backend jika ingin menampilkan jejak karier alumni secara lebih kaya.",
      },
      testimonial: {
        eyebrow: "Testimoni",
        title: "Suara alumni tentang pengalaman belajar",
        description: "Testimoni hanya muncul jika tersedia pada data alumni publik yang dikirim backend.",
        badgePrefix: "Lulusan",
        emptyTitle: "Belum ada testimoni alumni",
        emptyDescription: "Tambahkan `testimonial` pada profil alumni di backend untuk menampilkan kutipan di halaman ini.",
      },
      cta: {
        eyebrow: "Jejaring Alumni",
        title: "Profil alumni menjadi bukti kesinambungan pembinaan sekolah.",
        description:
          "Semakin lengkap data alumni di backend, semakin kuat pula halaman ini menjadi ruang inspirasi untuk siswa aktif, orang tua, dan calon peserta didik.",
        button: "Lanjut ke informasi sekolah",
      },
    },
    spmb: {
      steps: [
        "Isi formulir pendaftaran dan siapkan dokumen dasar calon peserta didik.",
        "Ikuti proses seleksi administrasi dan tahapan informasi dari sekolah.",
        "Lakukan daftar ulang setelah dinyatakan lolos sesuai jadwal resmi SPMB.",
      ],
      eyebrow: "SPMB",
      title: "Informasi Seleksi Penerimaan Murid Baru SMA ICMBs",
      description:
        "Halaman ini menjadi landing page utama untuk calon orang tua dan siswa yang ingin mengenal alur pendaftaran.",
      primaryPill: "Informasi Utama",
      primaryTitle: "Jalur masuk sekolah calon pemimpin dunia",
      primaryDescription:
        "SPMB SMA ICMBs dirancang untuk menjaring calon siswa yang siap bertumbuh secara akademik, karakter, dan kepemimpinan.",
      primaryButton: "Lihat MKB, MKS, dan MKL",
      stepsPill: "Tahapan",
      stepsTitle: "Alur singkat pendaftaran",
    },
    eSuggestion: {
      eyebrow: "E-Saran",
      title: "Saluran masukan untuk orang tua, siswa, dan calon peserta didik",
      description:
        "Halaman ini disiapkan sebagai pintu masuk saran digital. Saat backend formulir belum tersedia, pengguna tetap diarahkan ke kanal resmi sekolah.",
      formTitle: "Sampaikan masukan secara tertulis",
      formDescription:
        "Masukan terkait layanan, pembelajaran, fasilitas, atau informasi penerimaan siswa baru dapat dikirim ke kanal resmi sekolah.",
      formButton: "Kirim via Email",
      quickTitle: "Butuh respons cepat?",
      quickDescription: "Gunakan tombol WhatsApp melayang untuk menghubungi pihak sekolah secara langsung.",
      quickButton: "Lihat Informasi SPMB",
    },
  },
  en: {
    whatsapp: {
      ariaLabel: "Contact the school via WhatsApp",
      label: "WhatsApp",
    },
    home: {
      publishedFallback: "School publication",
      fallbackKicker: "Under the Yayasan Yatim Mandiri Foundation",
      fallbackTagline: "A School for Future Leaders",
      heroSummaryFallback: "A boarding school that nurtures student character, competence, creativity, and literacy in a focused way.",
      institutionEyebrow: "Institution Profile",
      profileIntroFallback:
        "A boarding school that balances academic growth, character building, leadership, and future readiness for students.",
      viewFullProfile: "View Full Profile",
      explorePrograms: "Explore Programs",
      portfolioPill: "Alumni Portfolio",
      news: {
        eyebrow: "Latest News",
        title: "The most recently published school updates",
      },
      articles: {
        eyebrow: "SMA ICMBs Articles",
        title: "Selected reads before the footer",
      },
      categories: {
        stateUniversity: "State University",
        privateUniversity: "Private University",
        serviceCollege: "Service College",
        training: "Training",
        internationalUniversity: "International University",
        entrepreneur: "Entrepreneur",
      },
      metrics: {
        focus: {
          pill: "Development Focus",
          title: "3 Pillars",
          description: "Character, competence, and creativity form the foundation of student development.",
        },
        alumni: {
          pill: "Alumni Track",
          description: "Alumni data is presented as evidence of educational continuity and graduate pathways.",
        },
        info: {
          pill: "Updates",
          description: "The school's public channels are continuously refreshed through news, agenda, gallery, and announcements.",
        },
      },
      pillars: {
        eyebrow: "MKB • MKS • MKL",
        title: "Three pillars of SMA ICMBs student development",
        programs: {
          mkb: {
            subtitle: "Building Learning Character",
            description:
              "Daily habits of manners, discipline, and consistent study culture to shape a strong student character foundation.",
          },
          mks: {
            subtitle: "Building Student Competence",
            description:
              "Academic and leadership strengthening through structured learning, achievement coaching, and intensive mentoring.",
          },
          mkl: {
            subtitle: "Building Creativity and Literacy",
            description:
              "A growth space for creativity, communication, and literacy so students are ready to read wider global opportunities.",
          },
        },
      },
      alumni: {
        eyebrow: "Alumni Distribution",
        title: "Alumni footprints across various further-study pathways",
        summaryTitle: "This distribution is built from alumni education, work, and professional journey data.",
        summaryDescription:
          "It helps prospective students and parents understand the school's development direction more concretely, not just through narrative claims.",
        testimonialTitle: "Alumni Testimony",
        testimonialFallback:
          "SMA ICMBs alumni reflect the continuity of academic coaching, character formation, and leadership vision.",
        testimonialNameFallback: "SMA ICMBs Alumni",
      },
      partners: {
        eyebrow: "Partnerships",
        title: "Collaborations that support student development",
        description: "Supporting the development ecosystem, networks, and enriched student learning experiences.",
        items: [
          { name: "University of Indonesia", abbr: "UI" },
          { name: "Bandung Institute of Technology", abbr: "ITB" },
          { name: "Gadjah Mada University", abbr: "UGM" },
          { name: "Airlangga University", abbr: "UNAIR" },
        ],
        labels: {
          foundation: "Yayasan Yatim Mandiri Foundation",
          university: "State University Partners",
          industry: "Industry and Business Partners",
          dormitory: "Dormitory and Mentoring Partners",
        },
      },
      achievements: {
        eyebrow: "Student Achievements",
        title: "Latest accomplishments published from the school backend",
        description: "This section reads featured achievements from admin-managed data, while the card style and visual emphasis stay in the frontend.",
      },
      gallery: {
        eyebrow: "Gallery & Facilities",
        title: "Learning spaces, activity documentation, and school room tour",
        description: "Gallery and facilities are combined so the school's visual information feels denser, modern, and easier to explore.",
        videoPill: "Room Tour Video",
        videoTitle: "SMA ICMBs Room Tour",
        videoDescription: "See the learning atmosphere and main school facilities from the official video.",
        openVideo: "Open Video",
        facilityPill: "Facility",
        galleryAlt: "School gallery",
      },
      heroQuickLinks: [
        {
          title: "Admission Information",
          description: "Registration path and latest selection flow.",
          href: "/spmb",
          icon: "SP",
        },
        {
          title: "Featured Programs",
          description: "MKB, MKS, and MKL as the pillars of student development.",
          href: "/program-unggulan",
          icon: "PU",
        },
        {
          title: "Alumni Profile",
          description: "Graduate pathways and where they go next.",
          href: "/profil-alumni",
          icon: "AL",
        },
      ],
    },
    schoolProfile: {
      history: {
        eyebrow: "School Profile",
        title: "Brief history and school environment",
        heading: "Brief History",
        paragraphTwo:
          "This school has grown with a focus on academics, character, leadership programs, and dormitory development to stay relevant to today's generation.",
        paragraphThree:
          "Growing facilities and collaboration across the entire school community form the main foundation for a strong learning environment.",
        mediaTitle: "School Environment",
        mediaDescription: "A comfortable, organized learning area that supports both academic and character development.",
      },
      greeting: {
        eyebrow: "Welcome Note",
        title: "Principal's welcome",
        positionFallback: "Principal",
        heading: "Principal's Welcome",
      },
      visionMission: {
        eyebrow: "Vision & Mission",
        title: "The direction of school education",
        vision: "Vision",
        mission: "Mission",
      },
      staff: {
        eyebrow: "Teachers & Staff",
        title: "School educators and education support team",
        description:
          "This section reads active teacher and staff profiles directly from the backend, so preview pages and frontend share the same data pattern.",
        teacher: "Teacher",
        staff: "Staff",
        fallbackBio: "A brief profile of the school's educators and support staff.",
      },
      video: {
        eyebrow: "School Videos",
        title: "School introduction and publication videos",
        description: "Videos stay linked to official sources and are not embedded carelessly outside the CSP allowlist.",
        openVideo: "Open video",
      },
    },
    information: {
      dateFallback: "-",
      news: {
        eyebrow: "News",
        title: "Latest published school news",
        description: "All news below is read from the backend and automatically reused for the article block as well.",
      },
      agenda: {
        eyebrow: "Agenda",
        title: "Current and upcoming activity schedule",
        description: "Public agenda items are shown directly from backend data that has been marked for website publication.",
        monthFallback: "Agenda",
        dayFallback: "-",
        summaryFallback: "School agenda published for the public information channel.",
      },
      media: {
        eyebrow: "Information",
        title: "School gallery, facilities, and articles",
        description: "The information page is refined to focus on campus visuals and articles that are easier to read.",
        facilityPill: "Featured Facilities",
        facilityTitle: "School facilities appear in one space together with the gallery.",
        facilityDescription: "Concise, visual, and still easy to update from the backend.",
        facilityBadge: "Facility",
      },
      articles: {
        eyebrow: "Teacher Articles",
        title: "Educational content published by the school",
        description:
          "For now, teacher articles reuse the public content already available in the system, so the page can run without an additional backend model.",
      },
    },
    featuredPrograms: {
      hero: {
        kicker: "MKB • MKS • MKL",
        title: "Three pillars of student development: MKB, MKS, and MKL.",
        description:
          "This page presents the school's three development pathways read directly from the backend: building learning character, building student competence, and building creativity and literacy.",
        primaryCta: "View the Three Pillars",
        secondaryCta: "Admission Information",
        stats: {
          mkb: "MKB: learning character and leadership",
          mks: "MKS: student competence and achievement",
          mkl: "MKL: active creativity and literacy",
          pillars: "Core student development pillars",
        },
        spotlightPill: "MKB Spotlight",
        spotlightFallbackTitle: "Building Learning Character",
        spotlightFallbackDescription:
          "Learning character is built through habits, student organization, discipline, and leadership experience.",
        spotlightOrganizationLabel: "Organization",
        spotlightOrganizationFallback: "Student organizations and learning development",
        spotlightProgramLabel: "Program",
        spotlightProgramFallback: "Leadership training and character formation",
        mediaChip: "Three Development Pillars",
        mediaFallbackTitle: "MKB, MKS, and MKL",
        mediaFallbackDescription:
          "The school's development system is designed to shape student character, competence, and creativity in balance.",
      },
      mkb: {
        eyebrow: "MKB",
        title: "Building Learning Character",
        description:
          "This pillar combines character development, student organization, and leadership training as the foundation of strong learning habits.",
        organizationPill: "Student Organization",
        organizationFallbackTitle: "Student Organization Development",
        organizationFallbackDescription:
          "Student organizations provide a training ground for responsibility, coordination, discipline, and collaborative learning culture.",
        period: "Period",
        leader: "Chairperson",
        viceLeader: "Vice Chairperson",
        trainingPill: "Leadership Training",
        trainingFallbackTitle: "Character and Leadership Development",
        trainingFallbackDescription:
          "Leadership programs help students build discipline, teamwork, and readiness to make decisions.",
        schedule: "Schedule",
        location: "Location",
        participants: "Participants",
        participantsSuffix: "students",
      },
      mks: {
        eyebrow: "MKS",
        title: "Building Student Competence",
        description:
          "This pillar highlights student achievements and accomplishments as outcomes of academic development, focus, and capability strengthening.",
      },
      mkl: {
        eyebrow: "MKL",
        title: "Building Creativity and Literacy",
        description:
          "This pillar showcases student growth through MKL programs, exploration of interests, expression, and literacy habits.",
      },
    },
    alumni: {
      hero: {
        kicker: "Alumni Profile",
        title: "Graduate journeys that remain connected to the school.",
        description:
          "This page presents featured alumni directly from the Laravel backend, including further study, current work, achievements, and published testimonials.",
        primaryCta: "View alumni",
        secondaryCta: "View testimonials",
        stats: {
          profiles: "Featured alumni profiles",
          universities: "Recorded further-study destinations",
          workplaces: "Institutions or workplaces",
          yearRange: "Graduation year range",
        },
        spotlightPill: "Alumni Spotlight",
        spotlightFallbackTitle: "SMA ICMBS Alumni",
        spotlightFallbackDescription:
          "Alumni profiles are displayed from official school data and serve as inspiration for active students.",
        graduation: "Graduation",
        major: "Major",
        study: "Further study",
        mediaChip: "Featured Alumni",
        mediaFallbackTitle: "School Alumni Network",
        mediaFallbackDescription:
          "Alumni stories help demonstrate the continuity of school development from study years to the next stage of life.",
      },
      list: {
        eyebrow: "Alumni List",
        title: "Graduate profiles shown on the public page",
        description: "All alumni cards below are read from the Laravel endpoint and are not hardcoded in the frontend.",
        badgePrefix: "Class of",
        fallbackProfile: "School alumni profile",
      },
      study: {
        eyebrow: "Further Study",
        title: "Universities recorded from alumni profiles",
        description: "This list is summarized from the further-study field currently available in the backend.",
        cardDescription: "A further-study destination published through alumni profiles.",
        emptyTitle: "University data is not available yet",
        emptyDescription: "Add `higher_education` in the backend to display alumni study destinations.",
      },
      career: {
        eyebrow: "Career Journey",
        title: "Institutions or workplaces where alumni contribute",
        description: "This summary uses the company or institution data already filled in alumni profiles.",
        pill: "Alumni Career",
        cardDescription: "This institution appears in alumni profiles shown on the public page.",
        emptyTitle: "Workplace data is not available yet",
        emptyDescription: "Fill the `company` field in the backend to display richer alumni career paths.",
      },
      testimonial: {
        eyebrow: "Testimonials",
        title: "Alumni voices about their learning experience",
        description: "Testimonials appear only when they are available in the public alumni data from the backend.",
        badgePrefix: "Class of",
        emptyTitle: "No alumni testimonials yet",
        emptyDescription: "Add a `testimonial` to alumni profiles in the backend to show quotes on this page.",
      },
      cta: {
        eyebrow: "Alumni Network",
        title: "Alumni profiles demonstrate the continuity of the school's development model.",
        description:
          "The richer the alumni data in the backend, the stronger this page becomes as an inspiration space for active students, parents, and prospective learners.",
        button: "Continue to school information",
      },
    },
    spmb: {
      steps: [
        "Complete the registration form and prepare the applicant's core documents.",
        "Follow the administrative selection process and information stages from the school.",
        "Re-register after being declared accepted according to the official admission schedule.",
      ],
      eyebrow: "Admission",
      title: "New Student Admission Information for SMA ICMBs",
      description:
        "This page serves as the main landing page for parents and students who want to understand the registration flow.",
      primaryPill: "Main Information",
      primaryTitle: "The entry path to a future leaders school",
      primaryDescription:
        "SMA ICMBs admission is designed to identify students who are ready to grow academically, in character, and in leadership.",
      primaryButton: "View MKB, MKS, and MKL",
      stepsPill: "Steps",
      stepsTitle: "A brief registration flow",
    },
    eSuggestion: {
      eyebrow: "E-Suggestion",
      title: "A feedback channel for parents, students, and prospective learners",
      description:
        "This page is prepared as a digital feedback entry point. While the backend form is not yet available, users are still directed to the school's official channels.",
      formTitle: "Send written feedback",
      formDescription:
        "Feedback regarding services, learning, facilities, or student admission information can be sent to the school's official channels.",
      formButton: "Send via Email",
      quickTitle: "Need a faster response?",
      quickDescription: "Use the floating WhatsApp button to contact the school directly.",
      quickButton: "View Admission Information",
    },
  },
};

function normalizeSiteCopy<T>(value: T): T {
  if (typeof value === "string") {
    return value
      .replaceAll("\u00e2\u20ac\u00a2", "\u2022")
      .replaceAll("\u00e2\u20ac\u201c", "\u2013")
      .replaceAll("\u00e2\u20ac\u201d", "\u2014") as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => normalizeSiteCopy(item)) as T;
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [key, normalizeSiteCopy(nestedValue)]),
    ) as T;
  }

  return value;
}

export function getSiteDictionary(locale: Locale): SiteDictionary {
  return normalizeSiteCopy(dictionaries[locale]);
}
