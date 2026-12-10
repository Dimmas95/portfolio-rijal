// ======================================================
// DYNAMIC PROJECT PAGE
//
// LOGIC UTAMA - JANGAN DIUBAH
//
// Menangani semua:
//
// /projects/work/project-a
// /projects/work/project-b
// /projects/work/project-c
//
// Nomor project ditentukan otomatis berdasarkan
// posisi project di data/projects.ts.
// ======================================================

import type { Metadata } from "next";

import { notFound } from "next/navigation";

import ProjectDetail from "@/components/ProjectDetail";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";


// ======================================================
// HANYA PROJECT YANG TERDAFTAR YANG BOLEH DIBUKA
// ======================================================

export const dynamicParams = false;


// ======================================================
// STATIC PROJECT ROUTES
// ======================================================

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}


// ======================================================
// PARAMS
// ======================================================

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};


// ======================================================
// SEO DINAMIS
// ======================================================

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );


  if (!project) {
    return {
      title: "Project",
    };
  }

  const description = project.description ?? siteConfig.description;


  return {
    title: project.title,

    description,

    alternates: {
      canonical:
        `/projects/work/${project.slug}`,
    },

    openGraph: {
      title:
        project.title,

      description,

      type:
        "article",

      images: [
        {
          url:
            project.thumbnail,

          alt:
            project.title,
        },
      ],
    },

    twitter: {
      card:
        "summary_large_image",

      title:
        project.title,

      description,

      images: [
        project.thumbnail,
      ],
    },
  };
}


// ======================================================
// PAGE
// ======================================================

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } =
    await params;


  // ====================================================
  // CARI INDEX PROJECT
  //
  // Index inilah yang juga menentukan nomor:
  //
  // index 0 → 01
  // index 1 → 02
  // dst.
  // ====================================================

  const projectIndex =
    projects.findIndex(
      (project) =>
        project.slug === slug
    );


  if (projectIndex === -1) {
    notFound();
  }


  const project =
    projects[projectIndex];


  // ====================================================
  // PREVIOUS / NEXT
  //
  // Tetap circular jika project > 1.
  // ====================================================

  const previousProject =
    projects[
      (
        projectIndex -
        1 +
        projects.length
      ) %
        projects.length
    ];


  const nextProject =
    projects[
      (
        projectIndex +
        1
      ) %
        projects.length
    ];


  // ====================================================
  // JIKA HANYA ADA 1 PROJECT
  //
  // Navigasi Previous / Next nanti disembunyikan.
  // ====================================================

  const showProjectNavigation =
    projects.length > 1;


  return (
    <ProjectDetail
      project={project}

      // Nomor otomatis
      projectIndex={
        projectIndex
      }

      previousProject={
        previousProject
      }

      nextProject={
        nextProject
      }

      showProjectNavigation={
        showProjectNavigation
      }
    />
  );
}
