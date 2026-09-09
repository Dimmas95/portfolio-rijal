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
    "Career & Practice",

  intro:
    "Pengalaman yang tumbuh melalui proses, eksplorasi visual, dan perhatian terhadap detail di setiap tahap produksi.",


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
        "2024 — NOW",

      role:
        "Editor / Videographer",

      company:
        "Freelance",

      description:
        "Mengembangkan berbagai karya visual melalui proses produksi, pengambilan gambar, dan editing dengan fokus pada ritme, emosi, dan penyampaian cerita.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      // Tambahkan atau hapus teks di dalam array ini.
      // Gunakan services: [] jika tidak ingin menampilkan tag.
      services: [
        "Video Editing",
        "Videography",
        "Post Production",
        "turu",
      ],
    },

    {
      number: "02",

      period:
        "2022 — 2024",

      role:
        "Video Editor",

      company:
        "Creative Projects",

      description:
        "Mengolah footage menjadi konten visual yang terstruktur melalui pemilihan shot, pacing, audio, transisi, serta penyempurnaan visual.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      services: [
        "Editing",
        "Color",
        "Sound",
        "turu",
      ],
    },

    {
      number: "03",

      period:
        "2020 — 2022",

      role:
        "Visual Creator",

      company:
        "Independent",

      description:
        "Membangun fondasi dalam produksi konten visual, eksplorasi kamera, komposisi, storytelling, dan berbagai pendekatan dalam editing.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      services: [
        "Content",
        "Camera",
        "Storytelling",
        "turu",
      ],
    },

    {
      number: "04",

      period:
        "2020 — 2022",

      role:
        "TURUTOGRAPHER",

      company:
        "Independent",

      description:
        "Membangun fondasi dalam produksi konten visual, eksplorasi kamera, komposisi, storytelling, dan berbagai pendekatan dalam editing.",

      // TAG / LABEL DI BAWAH DESKRIPSI
      services: [
        "Content",
        "Camera",
        "Storytelling",
        "turu",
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
      "Collaborative Experience",

    items: [
      {
        period:
          "2023 — 2024",

        title:
          "Creative Teamwork",

        description:
          "Dummy text untuk pengalaman bekerja bersama tim kreatif dalam menyusun konsep, membagi peran, dan menjaga arah visual tetap konsisten.",

        services: [
          "Team Collaboration",
          "Creative Direction",
        ],
      },

      {
        period:
          "2022 — 2023",

        title:
          "Project Coordination",

        description:
          "Dummy text untuk pengalaman mengatur alur komunikasi, kebutuhan produksi, dan proses revisi agar pekerjaan berjalan terarah dari awal hingga akhir.",

        services: [
          "Coordination",
          "Production",
        ],
      },

      {
        period:
          "2021 — 2022",

        title:
          "Visual Contribution",

        description:
          "Dummy text untuk pengalaman memberikan kontribusi visual melalui editing, dokumentasi, dan eksplorasi ide dalam sebuah organisasi atau komunitas.",

        services: [
          "Video Editing",
          "Documentation",
        ],
      },

      {
        period:
          "2020 — 2021",

        title:
          "Content Production",

        description:
          "Dummy text untuk pengalaman berkontribusi dalam perencanaan, pengambilan gambar, dan penyelesaian konten visual bersama sebuah tim.",

        services: [
          "Content Production",
          "Camera",
          "Post Production",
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
