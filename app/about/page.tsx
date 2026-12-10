// ======================================================
// ABOUT PAGE
//
// PAGE WRAPPER + SEO
//
// KONTEN:
// data/about.ts
// ======================================================

import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import AboutContent from "@/components/AboutContent";

import { aboutContent } from "@/data/about";


// ======================================================
// SEO
// ======================================================

export const metadata: Metadata = {
  title: aboutContent.seo.title,

  description:
    aboutContent.seo.description,

  alternates: {
    canonical: "/about",
  },
};


// ======================================================
// PAGE
// ======================================================

export default function AboutPage() {
  return (
    <main lang="en" className="site-shell min-h-screen text-white">
      <Navbar />

      <AboutContent />
    </main>
  );
}
