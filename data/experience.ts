// ======================================================
// KONTEN HALAMAN EXPERIENCE
//
// KONTEN - BOLEH DIEDIT
// ======================================================

export type CollaborativeExperienceItem = {
  title: string;
  description: string;
  period?: string;
  services?: string[];
};

export const experienceContent = {

    seo: {
  title: "Experience",
  description:
    "Pengalaman kerja dan proyek yang telah saya kerjakan sebagai editor dan videographer.",
},
  // ====================================================
  // HERO
  // ====================================================

  pageLabel:
    "03 / Experience",

  sideLabel:
    "Selected Timeline",

  titleTop:
    "EXPERI",

  titleBottom:
    "/ENCE",


  // ====================================================
  // INTRO
  // ====================================================

  introLabel:
    "WORK EXPERIENCE",

  intro:
    "",


  // ====================================================
  // RIWAYAT PENGALAMAN
  //
  // EDIT BAGIAN INI ketika pengguna memberikan
  // pengalaman kerja sebenarnya.
  // ====================================================

  experiences: [
    {
      number: "01",

      period:
        "November 2022 — January 2023",

      role:
        "PT Yogyakarta Tugu Televisi (Jogja TV)",

      company:
        "",

      description:
        "Being cameramen in the studio and outside the studio, both live and tapping.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      // Tambahkan atau hapus teks di dalam array ini.
      // Gunakan services: [] jika tidak ingin menampilkan tag.
      services: [
        "Cameramen",
        
      ],
    },

    {
      number: "02",

      period:
        "Desember 2023 — Maret 2024",

      role:
        "Video Trip Jogja",

      company:
        "",

      description:
        "Become a videographer and become a editor.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      services: [
        "Videographer",
        "Editor",
        
      ],
    },

    {
      number: "03",

      period:
        "Mei 2024 — Februari 2025",

      role:
        "Panwaslu Kecamatan Jumo",

      company:
        "",

      description:
        "Human resources, Data and Information Division.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      services: [
        "Managing Social Media (Instagram&Facebook)",
        "Content Design & Production",
        "Content Strategy & Copywriting",
        "Documenting Every Event",
      ],
    },

    {
      number: "04",

      period:
        "Oktober 2021 — Now",

      role:
        "Freelance",

      company:
        "",

      description:
        "",

      // TAG / LABEL DI BAWAH DESKRIPSI
      services: [
        "Videographer",
        "Photograper",
        "Pilot Drone",
        "Editor",
      ],
    },
  ],


  // ====================================================
  // COLLABORATIVE EXPERIENCE / PENGALAMAN ORGANISASI
  //
  // Setiap object di dalam items adalah satu pengalaman.
  // - Tambah/hapus object untuk mengatur pengalaman.
  // - period boleh diubah atau dihapus.
  // - services boleh ditambah, dikurangi, atau dihapus.
  //
  // Nomor tampil dihitung otomatis dari urutan array.
  // ====================================================

  collaborativeExperience: {
    label:
      "Organizational Experience",

    items: [
      {
        period:
          "Maret 2021 — Desember 2022",

        title:
          "KPM Temanggung-Yogyakarta",

        description:
          "Become a Videographer, Photograper, and Editor.",

        services: [
          "Managing Social Media (Instagram)",
          "Content Design and Production",
          "Content Strategy and Copywriting",
          "Documenting Every Event",
        ],
      },

      {
        period:
          "Maret 2022 — April 2023",

        title:
          "Sambirejo 1/Generus Baiturroyan",

        description:
          "Documenting every event, both videos and photos, and editing them.",

        services: [
          "Videographer",
          "Photograper",
          "Editor",
        ],
      },

      {
        period:
          "Juli 2025 — Now",

        title:
          "AKSARA",

        description:
          "Documenting every event, both videos and photos, and editing them.",

        services: [
          "Videographer",
          "Pilot Drone",
          "Editor",
        ],
      },

      {
        period:
          "2020 — 2021",

        title:
          "LINES DPD Kabupaten Temanggung",

        description:
          "Documenting every event, both videos and photos, and editing them.",

        services: [
          "Videographer",
          "Pilot Drone",
          "Editor",
        ],
      },
    ] as CollaborativeExperienceItem[],
  },


  // ====================================================
  // CTA
  // ====================================================

  cta: {
    label:
      "Continue Exploring",

    links: [
      {
        label:
          "Projects",

        href:
          "/projects",
      },

      {
        label:
          "Contact",

        href:
          "/contact",
      },
    ],
  },
};
