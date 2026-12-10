// ======================================================
// EXPERIENCE PAGE
//
// PAGE WRAPPER + SEO
//
// KONTEN:
// data/experience.ts
// ======================================================

import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import ExperienceContent from "@/components/ExperienceContent";

import { experienceContent } from "@/data/experience";


// ======================================================
// SEO
// ======================================================

export const metadata: Metadata = {
  title:
    experienceContent.seo.title,

  description:
    experienceContent.seo.description,

  alternates: {
    canonical: "/experience",
  },
};


// ======================================================
// PAGE
// ======================================================

export default function ExperiencePage() {
  return (
    <main lang="en" className="site-shell min-h-screen text-white">
      <Navbar />

      <ExperienceContent />
    </main>
  );
}
