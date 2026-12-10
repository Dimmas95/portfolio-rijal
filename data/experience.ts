// ======================================================
// KONTEN HALAMAN EXPERIENCE - BOLEH DIEDIT
// Urutkan pengalaman dari yang terbaru ke yang terlama.
// Nomor tampilan dibuat otomatis oleh component.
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
      "Pengalaman kerja Rijal Fatkhuroziq dalam editing, produksi foto dan video, serta konten media sosial.",
  },

  pageLabel: "03 / Experience",
  sideLabel: "Selected Timeline",
  titleTop: "EXPERI",
  titleBottom: "/ENCE",
  accessibleTitle: "Experience",

  introLabel: "WORK EXPERIENCE",
  intro:
    "My work has taken me from live television and field shoots to freelance video production.",

  experiences: [
    {
      period: "October 2021 — Present",
      role: "Videographer & Editor",
      company: "Freelance",
      description:
        "Working across videography, photography, drone footage, and editing.",
      services: ["Videographer", "Photographer", "Drone Pilot", "Editor"],
    },
    {
      period: "May 2024 — February 2025",
      role: "Human Resources, Data & Information",
      company: "Panwaslu Kecamatan Jumo",
      description:
        "Worked with HR, data, and information while handling social media content and event documentation.",
      services: [
        "Social Media",
        "Content Production",
        "Copywriting",
        "Event Documentation",
      ],
    },
    {
      period: "December 2023 — March 2024",
      role: "Videographer & Editor",
      company: "Video Trip Jogja",
      description: "Shot and edited video content.",
      services: ["Videographer", "Editor"],
    },
    {
      period: "November 2022 — January 2023",
      role: "Camera Operator",
      company: "PT Yogyakarta Tugu Televisi (Jogja TV)",
      description:
        "Operated cameras in and outside the studio for live and recorded productions.",
      services: ["Camera Operation"],
    },
  ],

  collaborativeExperience: {
    label: "Organizational Experience",
    items: [
      {
        period: "July 2025 — Present",
        title: "AKSARA",
        description:
          "Documenting events through video, drone footage, and editing.",
        services: ["Videographer", "Drone Pilot", "Editor"],
      },
      {
        period: "March 2022 — April 2023",
        title: "Sambirejo 1/Generus Baiturroyan",
        description:
          "Filmed and photographed events, then edited the material.",
        services: ["Videographer", "Photographer", "Editor"],
      },
      {
        period: "March 2021 — December 2022",
        title: "KPM Temanggung-Yogyakarta",
        description:
          "Created photo and video content and helped manage the organization's social media.",
        services: [
          "Videographer",
          "Photographer",
          "Editor",
          "Social Media",
        ],
      },
      {
        period: "2020 — 2021",
        title: "LINES DPD Kabupaten Temanggung",
        description:
          "Documented events through video and photography and edited the footage.",
        services: ["Videographer", "Drone Pilot", "Editor"],
      },
    ] as CollaborativeExperienceItem[],
  },

  cta: {
    label: "Continue Exploring",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Contact", href: "/contact" },
    ],
  },
};
