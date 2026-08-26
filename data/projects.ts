// ======================================================
// TIPE DATA PROJECT
//
// LOGIC - JANGAN DIUBAH
//
// Struktur ini menentukan informasi apa saja
// yang dimiliki oleh setiap project.
//
// File lain seperti:
// - Homepage
// - Projects Page
// - Project Detail
// - Previous / Next Project
//
// semuanya membaca data dari struktur ini.
// ======================================================

export type Project = {
  // ----------------------------------------------------
  // SLUG / URL PROJECT
  //
  // Digunakan untuk membuat alamat halaman project.
  //
  // Contoh:
  // slug: "project-01"
  //
  // URL:
  // /projects/work/project-01
  //
  // Gunakan:
  // - huruf kecil
  // - tanpa spasi
  // - gunakan tanda "-"
  //
  // Contoh bagus:
  // "company-profile-attina"
  // "wedding-film-2026"
  // "documentary-project"
  // ----------------------------------------------------
  slug: string;



  // ----------------------------------------------------
  // JUDUL PROJECT
  //
  // Judul utama yang akan tampil ke pengunjung.
  //
  // Contoh:
  // "Company Profile Attina"
  // "Wedding Story"
  // "Brand Campaign 2026"
  // ----------------------------------------------------
  title: string;


  // ----------------------------------------------------
  // KATEGORI PROJECT
  //
  // Contoh:
  // "Video Editing"
  // "Videography"
  // "Commercial"
  // "Documentary"
  // "Event"
  // "Company Profile"
  // ----------------------------------------------------
  category: string;


  // ----------------------------------------------------
  // JENIS MEDIA
  //
  // Menentukan apakah project utama berupa video atau foto.
  // ----------------------------------------------------
  mediaType: "video" | "photo";


  // ----------------------------------------------------
  // TAHUN PROJECT
  //
  // Contoh:
  // "2026"
  // ----------------------------------------------------
  year: string;


  // ----------------------------------------------------
  // PERAN / ROLE
  //
  // Menjelaskan kontribusi pada project.
  //
  // Contoh:
  // "Editor"
  // "Videographer"
  // "Editor / Videographer"
  // "Director / Editor"
  // ----------------------------------------------------
  role: string;


  // ----------------------------------------------------
  // DESKRIPSI PROJECT
  //
  // Ditampilkan pada halaman detail project.
  //
  // Sebaiknya menjelaskan:
  // - Apa projectnya
  // - Tujuan project
  // - Peran pengguna
  // - Pendekatan visual/editing jika relevan
  //
  // Ideal sekitar 2-5 kalimat.
  // ----------------------------------------------------
  description: string;


  // ----------------------------------------------------
  // ID VIDEO YOUTUBE
  //
  // PENTING:
  // Jangan masukkan URL YouTube lengkap.
  //
  // Contoh URL:
  // https://www.youtube.com/watch?v=ABC123XYZ
  //
  // Yang dimasukkan hanya:
  // "ABC123XYZ"
  //
  // Jika belum ada video:
  // youtubeId: ""
  //
  // Halaman detail otomatis menampilkan
  // "Video belum tersedia".
  // ----------------------------------------------------
  youtubeId: string;


  // ----------------------------------------------------
  // THUMBNAIL PROJECT
  //
  // File gambar disimpan di folder:
  // public/projects/
  //
  // Misalnya file:
  // public/projects/project-01.jpg
  //
  // Maka isi:
  // "/projects/project-01.jpg"
  //
  // Disarankan menggunakan rasio 16:9.
  //
  // Contoh resolusi:
  // 1600 x 900
  // 1920 x 1080
  // ----------------------------------------------------
  thumbnail: string;
};


// ======================================================
// DATA PROJECT
//
// KONTEN - BOLEH DIEDIT
//
// INILAH BAGIAN UTAMA YANG NANTI SERING DIUBAH.
//
// Jika ingin:
// - Mengganti judul
// - Mengganti kategori
// - Mengganti tahun
// - Mengganti role
// - Mengganti deskripsi
// - Mengganti YouTube
// - Mengganti thumbnail
// - Menambah project baru
//
// lakukan di bagian ini.
//
// JANGAN perlu mengedit:
// ProjectsContent.tsx
// SelectedVisuals.tsx
// ProjectDetail.tsx
// ======================================================

export const projects: Project[] = [

  // ====================================================
  // PROJECT 01
  // ====================================================
  {
    // URL:
    // /projects/work/project-01
    slug: "project-01",

    // Nomor urut project

    // JUDUL PROJECT - BOLEH DIEDIT
    title: "Project One",

    // KATEGORI - BOLEH DIEDIT
    category: "Video Editing",

    // JENIS MEDIA
    mediaType: "video",

    // TAHUN - BOLEH DIEDIT
    year: "2026",

    // PERAN - BOLEH DIEDIT
    role: "Editor / Videographer",

    // DESKRIPSI - BOLEH DIEDIT
    description:
      "Deskripsi singkat mengenai project ini. Ceritakan konsep, proses produksi, pendekatan visual, serta peran yang dilakukan dalam pengerjaan project.",

    // VIDEO YOUTUBE
    // Isi hanya ID videonya.
    // Kosongkan jika belum ada video.
    youtubeId: "",

    // THUMBNAIL
    // File:
    // public/projects/project-01.jpg
    thumbnail: "/projects/project-01.jpg",
  },


  // ====================================================
  // PROJECT 02
  // ====================================================
  {
    slug: "project-02",

   

    // JUDUL PROJECT - BOLEH DIEDIT
    title: "Project Two",

    // KATEGORI - BOLEH DIEDIT
    category: "Videography",

    // JENIS MEDIA
    mediaType: "video",

    // TAHUN - BOLEH DIEDIT
    year: "2026",

    // PERAN - BOLEH DIEDIT
    role: "Videographer",

    // DESKRIPSI - BOLEH DIEDIT
    description:
      "Deskripsi singkat mengenai project ini. Jelaskan tujuan project, pendekatan pengambilan gambar, dan kontribusi dalam proses produksinya.",

    // YOUTUBE ID
    youtubeId: "",

    // FILE:
    // public/projects/project-02.jpg
    thumbnail: "/projects/project-02.jpg",
  },


  // ====================================================
  // PROJECT 03
  // ====================================================
  {
    slug: "project-03",

    

    // JUDUL PROJECT - BOLEH DIEDIT
    title: "Project Three",

    // KATEGORI - BOLEH DIEDIT
    category: "Commercial",

    // JENIS MEDIA
    mediaType: "photo",

    // TAHUN - BOLEH DIEDIT
    year: "2025",

    // PERAN - BOLEH DIEDIT
    role: "Editor",

    // DESKRIPSI - BOLEH DIEDIT
    description:
      "Deskripsi singkat mengenai project commercial ini. Jelaskan konsep, kebutuhan visual, proses editing, dan hasil yang ingin disampaikan kepada audiens.",

    // YOUTUBE ID
    youtubeId: "",

    // FILE:
    // public/projects/project-03.jpg
    thumbnail: "/projects/project-03.jpg",
  },


  // ====================================================
  // PROJECT 04
  // ====================================================
  {
    slug: "project-04",

    

    // JUDUL PROJECT - BOLEH DIEDIT
    title: "Project Four",

    // KATEGORI - BOLEH DIEDIT
    category: "Visual Story",

    // JENIS MEDIA
    mediaType: "photo",

    // TAHUN - BOLEH DIEDIT
    year: "2025",

    // PERAN - BOLEH DIEDIT
    role: "Editor / Videographer",

    // DESKRIPSI - BOLEH DIEDIT
    description:
      "Project visual storytelling yang menggabungkan pengambilan gambar, ritme editing, suara, dan penyusunan cerita menjadi pengalaman visual yang utuh.",

    // YOUTUBE ID
    youtubeId: "",

    // FILE:
    // public/projects/project-04.jpg
    thumbnail: "/projects/project-04.jpg",
  },
];


// ======================================================
// CARA MENAMBAH PROJECT BARU
//
// COPY salah satu object project di atas,
// lalu tempel sebelum penutup:
//
// ];
//
// Contoh:
//
// {
//   slug: "project-05",
//   number: "05",
//   title: "Project Five",
//   category: "Documentary",
//   mediaType: "video",
//   year: "2026",
//   role: "Editor / Videographer",
//   description:
//     "Deskripsi project...",
//   youtubeId: "ABC123XYZ",
//   thumbnail: "/projects/project-05.jpg",
// },
//
// Kemudian tambahkan file:
//
// public/projects/project-05.jpg
//
// Project otomatis akan muncul pada:
// - Homepage
// - Selected Visuals
// - Projects Page
// - Project Detail
// - Previous / Next Navigation
//
// Tidak perlu membuat page baru.
// ======================================================
