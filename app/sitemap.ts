// ======================================================
// SITEMAP
//
// LOGIC - JANGAN DIUBAH
//
// Next.js otomatis menghasilkan:
//
// /sitemap.xml
//
// Semua project dari data/projects.ts
// juga otomatis masuk sitemap.
// ======================================================

import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";


export default function sitemap(): MetadataRoute.Sitemap {
  // ====================================================
  // HALAMAN UTAMA
  // ====================================================

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,

      lastModified:
        new Date(),

      changeFrequency:
        "monthly",

      priority: 1,
    },

    {
      url:
        `${siteConfig.url}/about`,

      lastModified:
        new Date(),

      changeFrequency:
        "yearly",

      priority: 0.8,
    },

    {
      url:
        `${siteConfig.url}/experience`,

      lastModified:
        new Date(),

      changeFrequency:
        "yearly",

      priority: 0.8,
    },

    {
      url:
        `${siteConfig.url}/projects`,

      lastModified:
        new Date(),

      changeFrequency:
        "monthly",

      priority: 0.9,
    },

    {
      url:
        `${siteConfig.url}/contact`,

      lastModified:
        new Date(),

      changeFrequency:
        "yearly",

      priority: 0.7,
    },
  ];


  // ====================================================
  // PROJECT DETAIL
  //
  // Otomatis mengikuti data/projects.ts.
  //
  // Tambah Project 05 →
  // sitemap otomatis mendapat Project 05.
  // ====================================================

  const projectPages: MetadataRoute.Sitemap =
    projects.map((project) => ({
      url:
        `${siteConfig.url}/projects/work/${project.slug}`,

      lastModified:
        new Date(),

      changeFrequency:
        "yearly",

      priority: 0.8,
    }));


  return [
    ...staticPages,
    ...projectPages,
  ];
}