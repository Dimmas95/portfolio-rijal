// ======================================================
// PROJECTS PAGE
//
// PAGE WRAPPER + SEO
//
// KONTEN:
// data/projects-page.ts
// ======================================================

import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import ProjectsContent from "@/components/ProjectsContent";

import { projectsPageContent } from "@/data/projects-page";


// ======================================================
// SEO
// ======================================================

export const metadata: Metadata = {
  title:
    projectsPageContent.seo.title,

  description:
    projectsPageContent.seo.description,

  alternates: {
    canonical: "/projects",
  },
};


// ======================================================
// PAGE
// ======================================================

export default function ProjectsPage() {
  return (
    <main lang="en" className="site-shell min-h-screen text-white">
      <Navbar />

      <ProjectsContent />
    </main>
  );
}
