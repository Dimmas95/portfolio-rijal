// ======================================================
// KONFIGURASI UTAMA WEBSITE
//
// KONTEN - BOLEH DIEDIT
//
// File ini menjadi pusat informasi umum website,
// terutama untuk:
// - SEO
// - Metadata
// - Open Graph
// - Sitemap
// - Robots
//
// Nantinya kita juga bisa memakai data ini untuk
// Contact, Footer, Navbar, dll agar tidak ada
// informasi yang ditulis berulang-ulang.
// ======================================================


// ======================================================
// URL WEBSITE
//
// SAAT DEVELOPMENT:
// otomatis memakai http://localhost:3000
//
// SAAT SUDAH DI CLOUDFLARE:
// nanti kita isi environment variable:
//
// NEXT_PUBLIC_SITE_URL=https://domainanda.com
//
// Jadi file ini tidak perlu diubah saat pindah domain.
// ======================================================

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "http://localhost:3000";


// ======================================================
// INFORMASI WEBSITE
//
// KONTEN - BOLEH DIEDIT
// ======================================================

export const siteConfig = {
  // Nama pemilik portfolio
  name: "Rijal Fatkhuroziq",

  //Initial / logo teks
    initial: "RF",

  // Profesi utama
  role: "Editor & Videographer",

  // Nama lengkap website
  title:
    "Rijal Fatkhuroziq — Editor & Videographer",

  // Deskripsi untuk Google dan social media
  description:
    "Portfolio Rijal Fatkhuroziq, editor dan videographer yang berfokus pada visual storytelling, video editing, dan produksi video.",

  // Lokasi
  location: "Indonesia",

  // Tahun portfolio
  year: "2026",

  // URL website
  url: siteUrl,

  // ====================================================
  // KEYWORDS SEO
  //
  // Tidak perlu memasukkan terlalu banyak keyword.
  // Fokus pada bidang yang benar-benar relevan.
  // ====================================================
  keywords: [
    "Rijal Fatkhuroziq",
    "Video Editor",
    "Videographer",
    "Video Editing",
    "Visual Storytelling",
    "Portfolio Videographer",
    "Portfolio Video Editor",
    "Indonesia",
  ],
};