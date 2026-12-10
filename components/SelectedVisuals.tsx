"use client";

// ======================================================
// SELECTED VISUALS
//
// TAMPILAN / ANIMASI PROJECT DI HOMEPAGE
//
// KONTEN TIDAK DIEDIT DI FILE INI.
//
// Untuk mengubah judul section:
// data/home.ts
//
// Untuk mengubah project:
// data/projects.ts
// ======================================================

import Image from "next/image";

import {
  AnimatePresence,
  motion,
} from "motion/react";

import { useState } from "react";

import TransitionLink from "@/components/TransitionLink";

import { homeContent } from "@/data/home";
import { projects } from "@/data/projects";
import { getProjectNumber } from "@/lib/projectNumber";

// Beranda menampilkan paling banyak empat karya pilihan.
// Pilih karya melalui featuredOnHome di data/projects.ts.
const featuredProjects = projects
  .filter((project) => project.featuredOnHome)
  .slice(0, 4);


// ======================================================
// MEDIA BADGE
//
// Menandai project sebagai video atau foto. Metadata media
// berasal dari data/projects.ts.
// ======================================================

function MediaBadge({
  type,
}: {
  type: "video" | "photo";
}) {
  const isVideo = type === "video";

  return (
    <span
      className="
        inline-flex
        items-center
        gap-2
        rounded-full
        border
        border-white/20
        bg-black/25
        px-3
        py-1.5
        text-[10px]
        uppercase
        tracking-[0.14em]
        text-white/75
        backdrop-blur-sm
      "
    >
      <span
        aria-hidden="true"
        className="flex size-3 items-center justify-center"
      >
        {isVideo ? (
          <svg viewBox="0 0 12 12" className="size-3 fill-current">
            <path d="M3 2.2v7.6L9.4 6 3 2.2Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 12 12" className="size-3 fill-none stroke-current" strokeWidth="1.2">
            <rect x="1.5" y="2" width="9" height="8" rx="1" />
            <circle cx="4" cy="4.5" r="0.8" fill="currentColor" stroke="none" />
            <path d="m2.5 8 2.2-2 1.5 1.2 1.2-1.1 2.1 2" />
          </svg>
        )}
      </span>
      {isVideo ? "Video" : "Photo"}
    </span>
  );
}


// ======================================================
// COMPONENT
// ======================================================

export default function SelectedVisuals() {
  // ====================================================
  // PROJECT YANG SEDANG AKTIF UNTUK DESKTOP PREVIEW
  //
  // LOGIC - JANGAN DIUBAH
  // ====================================================

  const [
    activeSlug,
    setActiveSlug,
  ] = useState(
    featuredProjects[0]?.slug ?? ""
  );


  const activeProject =
    featuredProjects.find(
      (project) =>
        project.slug === activeSlug
    ) ?? featuredProjects[0];


  // ====================================================
  // JIKA BELUM ADA PROJECT
  //
  // Mencegah error apabila projects.ts kosong.
  // ====================================================

  if (!activeProject) {
    return null;
  }


  return (
    <section
      id="portfolio"
      className="
        scroll-mt-24
        border-t
        border-white/20
        px-5
        py-16

        sm:px-6

        md:px-8
        md:py-20

        lg:px-10
        lg:py-28

        xl:px-12
      "
    >
      {/* ==================================================
          HEADER SECTION

          KONTEN:
          data/home.ts
          → selectedVisuals
      ================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.75,
          ease: [
            0.22,
            1,
            0.36,
            1,
          ],
        }}
        className="
          mb-10
          flex
          items-center
          justify-between
          gap-6
          border-b
          border-white/20
          pb-4

          md:mb-14
        "
      >
        <span
          className="
            text-xs
            uppercase
            tracking-[0.15em]
            text-white/50

            sm:text-sm
          "
        >
          {
            homeContent
              .selectedVisuals
              .label
          }
        </span>

        <span
          className="
            text-right
            text-xs
            text-white/55

            sm:text-sm
          "
        >
          {
            homeContent
              .selectedVisuals
              .sideLabel
          }
        </span>
      </motion.div>


      {/* ==================================================
          MOBILE + TABLET

          Pada layar di bawah lg:
          - Tidak memakai hover preview
          - Thumbnail tidak ditampilkan sebagai panel samping
          - Informasi project tetap lengkap
      ================================================== */}

      <div className="lg:hidden">
        {featuredProjects.map(
          (
            project,
            index
          ) => (
            <motion.div
              key={
                project.slug
              }
              initial={{
                opacity: 0,
                y: 35,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: 0.75,
                delay:
                  index * 0.04,
                ease: [
                  0.22,
                  1,
                  0.36,
                  1,
                ],
              }}
            >
              <TransitionLink
                href={`/projects/work/${project.slug}`}

                // ==========================================
                // CUSTOM CURSOR
                //
                // Digunakan VisualPolish.tsx.
                // Desktop akan menampilkan cursor VIEW.
                // ==========================================
                data-cursor="view"

                className="
                  group
                  block
                  border-b
                  border-white/20
                  py-6

                  md:py-7
                "
              >
                <div
                  className="
                    grid
                    gap-4

                    md:grid-cols-[45px_1fr_auto]
                    md:items-center
                    md:gap-8
                  "
                >
                  {/* NOMOR */}
                  <span
                    className="
                      text-xs
                      text-white/55
                    "
                  >
                    {
                      getProjectNumber(index)
                    }
                  </span>


                  {/* PROJECT TITLE */}
                  <div>
                    <h3
                      className="
                        text-3xl
                        font-medium
                        tracking-[-0.045em]
                        transition-transform
                        duration-500

                        group-hover:translate-x-2

                        sm:text-4xl

                        md:text-5xl
                      "
                    >
                      {
                        project.title
                      }
                    </h3>


                    {/* MOBILE META */}
                    <div
                      className="
                        mt-3
                        flex
                        items-center
                        gap-3
                        text-xs
                        text-white/55

                        md:hidden
                      "
                    >
                      <span>
                        {
                          project.category
                        }
                      </span>

                      {project.year ? (
                        <>
                          <span>/</span>
                          <span>{project.year}</span>
                        </>
                      ) : null}
                    </div>
                  </div>


                  {/* TABLET META */}
                  <div
                    className="
                      hidden
                      text-right
                      text-xs
                      text-white/55

                      md:block
                    "
                  >
                    <p>
                      {
                        project.category
                      }
                    </p>

                    {project.year ? <p className="mt-1">{project.year}</p> : null}
                  </div>
                </div>

                {/* MOBILE MEDIA PREVIEW */}
                <div
                  className="
                    relative
                    mt-5
                    aspect-[16/9]
                    overflow-hidden
                    bg-neutral-900

                    md:mt-6
                  "
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 90vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4">
                    <MediaBadge type={project.mediaType} />
                  </div>
                </div>
              </TransitionLink>
            </motion.div>
          )
        )}
      </div>


      {/* ==================================================
          DESKTOP LAYOUT

          lg ke atas:
          - daftar project kiri
          - hover preview kanan
      ================================================== */}

      <div
        className="
          hidden

          lg:grid
          lg:grid-cols-[1.1fr_0.9fr]
          lg:gap-12

          xl:gap-16
        "
      >
        {/* ==================================================
            PROJECT LIST
        ================================================== */}

        <div>
          {featuredProjects.map(
            (
              project,
              index
            ) => {
              const active =
                project.slug ===
                activeProject.slug;


              return (
                <motion.div
                  key={
                    project.slug
                  }
                  initial={{
                    opacity: 0,
                    y: 35,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration:
                      0.75,

                    delay:
                      index *
                      0.04,

                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                >
                  <TransitionLink
                    href={`/projects/work/${project.slug}`}
                    data-cursor="view"

                    onMouseEnter={() =>
                      setActiveSlug(
                        project.slug
                      )
                    }

                    className="
                      group
                      grid
                      grid-cols-[48px_1fr_auto]
                      items-center
                      gap-6
                      border-b
                      border-white/20
                      py-8
                    "
                  >
                    {/* NOMOR */}
                    <span
                      className={`
                        text-xs
                        transition-colors
                        duration-300

                        ${
                          active
                            ? "text-white/60"
                            : "text-white/20"
                        }
                      `}
                    >
                      {
                        getProjectNumber(index)
                      }
                    </span>


                    {/* TITLE */}
                    <h3
                      className={`
                        text-4xl
                        font-medium
                        tracking-[-0.045em]
                        transition-all
                        duration-500

                        group-hover:translate-x-2

                        xl:text-5xl

                        ${
                          active
                            ? "text-white"
                            : "text-white/55"
                        }
                      `}
                    >
                      {
                        project.title
                      }
                    </h3>


                    {/* META */}
                    <div
                      className={`
                        text-right
                        text-xs
                        transition-colors
                        duration-300

                        ${
                          active
                            ? "text-white/50"
                            : "text-white/55"
                        }
                      `}
                    >
                      <p>
                        {
                          project.category
                        }
                      </p>

                      {project.year ? <p className="mt-1">{project.year}</p> : null}
                    </div>
                  </TransitionLink>
                </motion.div>
              );
            }
          )}
        </div>


        {/* ==================================================
            STICKY PREVIEW

            THUMBNAIL:
            data/projects.ts
        ================================================== */}

        <div className="relative">
          <div
            className="
              sticky
              top-8
            "
          >
            <TransitionLink
              href={`/projects/work/${activeProject.slug}`}
              aria-label={`${activeProject.mediaType === "video" ? "Tonton video" : "Lihat foto"} ${activeProject.title}`}
              data-cursor="view"
              className="
                block
                relative
                aspect-4/3
                overflow-hidden
                bg-neutral-900
              "
            >
              <AnimatePresence
                mode="wait"
              >
                <motion.div
                  key={
                    activeProject.slug
                  }
                  initial={{
                    opacity: 0,
                    scale: 1.025,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.985,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                  className="
                    absolute
                    inset-0
                  "
                >
                  <Image
                    src={
                      activeProject.thumbnail
                    }
                    alt={
                      activeProject.title
                    }
                    fill

                    // ======================================
                    // PENTING:
                    // "sizes" sengaja satu baris.
                    // Jangan dibuat multiline.
                    // ======================================
                    sizes="(max-width: 1023px) 100vw, 40vw"

                    className="
                      object-cover
                    "
                  />
                </motion.div>
              </AnimatePresence>


              {/* PREVIEW OVERLAY */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-linear-to-t
                  from-black/35
                  via-transparent
                  to-transparent
                "
              />

              <div className="absolute bottom-5 left-5">
                <MediaBadge type={activeProject.mediaType} />
              </div>
            </TransitionLink>


            {/* PREVIEW INFO */}
            {activeProject.role || activeProject.year ? <div
              className="
                mt-4
                flex
                items-start
                justify-between
                gap-8
                text-xs
                text-white/55
              "
            >
              {activeProject.role ? <span>{activeProject.role}</span> : null}

              {activeProject.year ? <span>{activeProject.year}</span> : null}
            </div> : null}
          </div>
        </div>
      </div>


      {/* ==================================================
          VIEW ALL PROJECTS
      ================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.75,
        }}
        className="
          mt-12
          flex
          flex-wrap
          gap-x-8
          gap-y-5

          md:mt-16

          lg:mt-20
        "
      >
        <TransitionLink
          href="/projects"
          className="
            group
            inline-flex
            items-center
            gap-3
            text-sm
            text-white/60
            transition-colors
            duration-300

            hover:text-white
          "
        >
          <span>
            {
              homeContent
                .selectedVisuals
                .viewAllLabel
            }
          </span>

          <span
            className="
              transition-transform
              duration-300

              group-hover:translate-x-1
            "
          >
            →
          </span>
        </TransitionLink>
        <TransitionLink
          href="/contact"
          className="group inline-flex items-center gap-3 text-sm text-white/60 transition-colors duration-300 hover:text-white"
        >
          <span>{homeContent.selectedVisuals.contactLabel}</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </TransitionLink>
      </motion.div>
    </section>
  );
}
