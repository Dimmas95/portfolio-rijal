// ======================================================
// KONTEN PROJECT - BOLEH DIEDIT
// ======================================================
// Urutan array menentukan urutan kartu, nomor, dan navigasi.
// Empat video dan satu seri foto berasal dari Cloudinary.
// Tahun, peran, dan deskripsi video yang belum pasti disembunyikan.
// Foto dan thumbnail disimpan di public/projects/ agar tetap ringan.
// ======================================================

export type ProjectVideo =
  | {
      provider: "cloudinary";
      cloudName: string;
      publicId: string;
    }
  | {
      provider: "youtube";
      id: string;
    };

export type Project = {
  slug: string;
  title: string;
  category: string;
  mediaType: "video" | "photo";
  featuredOnHome: boolean;
  year?: string;
  role?: string;
  description?: string;
  video?: ProjectVideo;
  photos?: {
    src: string;
    alt: string;
    position?: string;
  }[];
  thumbnail: string;
};

const cloudinaryCloudName = "pmmcquvo";

export const projects: Project[] = [
  {
    slug: "project-01",
    title: "Pereng Ndue Gawe",
    category: "Video",
    mediaType: "video",
    featuredOnHome: true,
    video: {
      provider: "cloudinary",
      cloudName: cloudinaryCloudName,
      publicId: "WSB",
    },
    thumbnail: "/projects/wsb.jpg",
  },
  {
    slug: "project-02",
    title: "SD Negeri 2 Mangunsari",
    category: "Video",
    mediaType: "video",
    featuredOnHome: true,
    video: {
      provider: "cloudinary",
      cloudName: cloudinaryCloudName,
      publicId: "SD_2_N_MANGUNSARI",
    },
    thumbnail: "/projects/sd-2-n-mangunsari.jpg",
  },
  {
    slug: "project-03",
    title: "Genfest 2026",
    category: "Video",
    mediaType: "video",
    featuredOnHome: true,
    video: {
      provider: "cloudinary",
      cloudName: cloudinaryCloudName,
      publicId: "GENFEST_2026",
    },
    thumbnail: "/projects/genfest-2026.jpg",
  },
  {
    slug: "project-04",
    title: "Kedopokan 2021",
    category: "Video",
    mediaType: "video",
    featuredOnHome: false,
    video: {
      provider: "cloudinary",
      cloudName: cloudinaryCloudName,
      publicId: "KEDOPOKAN_2021",
    },
    thumbnail: "/projects/kedopokan-2021.jpg",
  },
  {
    slug: "wisuda",
    // Sumber foto: Cloudinary pmmcquvo / WISUDA1, WISUDA2, WISUDA3, WISUDA4.
    title: "Wisuda",
    category: "Photography",
    mediaType: "photo",
    featuredOnHome: true,
    role: "Photographer",
    description: "Four portraits from a graduation day.",
    thumbnail: "/projects/wisuda-1.jpg",
    photos: [
      {
        src: "/projects/wisuda-1.jpg",
        alt: "Graduate holding a diploma in a graduation gown",
        position: "center 40%",
      },
      {
        src: "/projects/wisuda-2.jpg",
        alt: "Graduate posing with flowers on the stairs",
        position: "center 40%",
      },
      {
        src: "/projects/wisuda-3.jpg",
        alt: "Graduate holding a diploma in sunlight",
        position: "center 35%",
      },
      {
        src: "/projects/wisuda-4.jpg",
        alt: "Graduate tossing a graduation cap",
        position: "center 40%",
      },
    ],
  },
];
