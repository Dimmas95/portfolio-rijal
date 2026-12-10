// ======================================================
// ROOT LAYOUT
//
// LOGIC UTAMA WEBSITE.
//
// File ini menangani:
// - Font
// - SEO global
// - Metadata
// - Page Transition Provider
//
// Sebaiknya jangan mengubah struktur utama file ini
// jika hanya ingin mengganti konten website.
// ======================================================

import type { Metadata } from "next";

import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import "./globals.css";

import PageTransitionProvider from "@/components/PageTransitionProvider";
import { siteConfig } from "@/data/site";
import VisualPolish from "@/components/VisualPolish";



// ======================================================
// FONT
//
// LOGIC / TAMPILAN
// ======================================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


// ======================================================
// GLOBAL METADATA / SEO
//
// Sebagian besar isinya mengambil data dari:
//
// data/site.ts
//
// Jika ingin mengganti:
// - Nama
// - Profesi
// - Deskripsi
// - Keyword
//
// edit data/site.ts, bukan bagian ini.
// ======================================================

export const metadata: Metadata = {
  // ====================================================
  // BASE URL
  //
  // Digunakan Next.js untuk membuat URL absolut.
  // ====================================================
  metadataBase: new URL(siteConfig.url),


  // ====================================================
  // TITLE
  //
  // Homepage:
  // Rijal Fatkhuroziq — Visual Content & Social Media
  //
  // Halaman lain:
  // About — Rijal Fatkhuroziq
  // Projects — Rijal Fatkhuroziq
  // dst.
  // ====================================================
  title: {
    default: siteConfig.title,
    template: `%s — ${siteConfig.name}`,
  },


  // ====================================================
  // DESKRIPSI GOOGLE
  // ====================================================
  description: siteConfig.description,


  // ====================================================
  // KEYWORDS
  // ====================================================
  keywords: siteConfig.keywords,


  // ====================================================
  // IDENTITAS
  // ====================================================
  applicationName: `${siteConfig.name} Portfolio`,

  authors: [
    {
      name: siteConfig.name,
    },
  ],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  category: "Portfolio",


  // ====================================================
  // CANONICAL URL HOMEPAGE
  //
  // Membantu search engine memahami URL utama.
  // ====================================================
  alternates: {
    canonical: "/",
  },


  // ====================================================
  // ROBOTS
  //
  // Website boleh diindeks search engine.
  // ====================================================
  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },


  // ====================================================
  // OPEN GRAPH
  //
  // Digunakan saat website dibagikan melalui:
  // - WhatsApp
  // - Facebook
  // - LinkedIn
  // - Telegram
  // - Discord
  // dll.
  //
  // Gambarnya akan dibuat otomatis oleh:
  // app/opengraph-image.tsx
  // ====================================================
  openGraph: {
    type: "website",
    locale: "id_ID",

    url: siteConfig.url,

    siteName:
      `${siteConfig.name} Portfolio`,

    title: siteConfig.title,

    description:
      siteConfig.description,
  },


  // ====================================================
  // X / TWITTER CARD
  //
  // Preview gambar besar saat link dibagikan.
  // ====================================================
  twitter: {
    card: "summary_large_image",

    title: siteConfig.title,

    description:
      siteConfig.description,
  },
};


// ======================================================
// ROOT LAYOUT COMPONENT
// ======================================================

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`
          ${geistSans.variable}
          ${geistMono.variable}
          antialiased
        `}
      >
        <PageTransitionProvider>
          {children}
          <VisualPolish />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
