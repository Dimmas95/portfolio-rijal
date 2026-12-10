"use client";

// ======================================================
// PROJECTS CONTENT
//
// TAMPILAN / ANIMASI HALAMAN PROJECTS
//
// KONTEN UMUM HALAMAN:
// data/projects-page.ts
//
// DATA SETIAP PROJECT:
// data/projects.ts
//
// IDENTITAS:
// data/site.ts
//
// Tidak perlu mengedit teks pengguna di file ini.
// ======================================================

import Image from "next/image";

import { motion } from "motion/react";

import TransitionLink from "@/components/TransitionLink";

import { projectsPageContent } from "@/data/projects-page";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { getProjectNumber } from "@/lib/projectNumber";


// ======================================================
// PROJECTS PAGE
// ======================================================

export default function ProjectsContent() {
  return (
    <>
      {/* ==================================================
          HERO
      ================================================== */}

      <section
        className="
          px-5
          pb-16
          pt-16

          sm:px-6

          md:px-8
          md:pb-24
          md:pt-24

          lg:px-10
          lg:pb-32
          lg:pt-28

          xl:px-12
        "
      >
        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            duration: 0.7,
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
              projectsPageContent.pageLabel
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
              projectsPageContent.sideLabel
            }
          </span>
        </motion.div>


        {/* TITLE TOP */}
        <div className="overflow-hidden">
          <motion.h1
            aria-label={projectsPageContent.accessibleTitle}
            initial={{
              y: "110%",
            }}
            animate={{
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.1,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              text-[15vw]
              font-medium
              leading-[0.8]
              tracking-[-0.075em]

              sm:text-[14vw]

              md:text-[11vw]

              lg:text-[9.5vw]

              xl:text-[8.7vw]

              2xl:text-[7.8vw]
            "
          >
            {
              projectsPageContent.titleTop
            }
          </motion.h1>
        </div>


        {/* TITLE BOTTOM */}
        <div className="overflow-hidden">
          <motion.div aria-hidden="true"
            initial={{
              y: "110%",
            }}
            animate={{
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.18,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              text-[15vw]
              font-medium
              leading-[0.8]
              tracking-[-0.075em]

              sm:text-[14vw]

              md:text-[11vw]

              lg:text-[9.5vw]

              xl:text-[8.7vw]

              2xl:text-[7.8vw]
            "
          >
            {
              projectsPageContent.titleBottom
            }
          </motion.div>
        </div>
      </section>


      {/* ==================================================
          INTRO
      ================================================== */}

      <section
        className="
          grid
          gap-10
          border-t
          border-white/20
          px-5
          py-16

          sm:px-6

          md:grid-cols-[0.55fr_1.45fr]
          md:gap-12
          md:px-8
          md:py-24

          lg:grid-cols-[0.7fr_2fr]
          lg:px-10
          lg:py-28

          xl:px-12
        "
      >
        <motion.p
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
            duration: 0.7,
          }}
          className="
            text-xs
            uppercase
            tracking-[0.18em]
            text-white/55
          "
        >
          {
            projectsPageContent.introLabel
          }
        </motion.p>


        <motion.p
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
          className="
            max-w-5xl
            text-2xl
            font-medium
            leading-[1.28]
            tracking-[-0.035em]

            sm:text-3xl

            md:text-4xl
            md:leading-[1.22]

            lg:text-5xl
          "
        >
          {
            projectsPageContent.intro
          }
        </motion.p>
      </section>


      {/* ==================================================
          PROJECT GRID

          Semua isi project otomatis berasal dari:
          data/projects.ts

          Tambah project di projects.ts →
          otomatis muncul di halaman ini.
      ================================================== */}

      <section
        className="
          border-t
          border-white/20
          px-5
          py-16

          sm:px-6

          md:px-8
          md:py-24

          lg:px-10
          lg:py-32

          xl:px-12
        "
      >
        <div
          className="
            grid
            grid-cols-1
            gap-x-6
            gap-y-14

            md:grid-cols-2
            md:gap-x-8
            md:gap-y-20

            lg:grid-cols-12
            lg:gap-x-8
            lg:gap-y-28

            xl:gap-x-10
          "
        >
          {projects.map(
            (
              project,
              index
            ) => (
              <ProjectCard
                key={
                  project.slug
                }
                project={
                  project
                }
                index={
                  index
                }
              />
            )
          )}
        </div>
      </section>


      {/* ==================================================
          CTA
      ================================================== */}

      <section
        className="
          border-t
          border-white/20
          px-5
          py-20

          sm:px-6

          md:px-8
          md:py-24

          lg:px-10
          lg:py-32

          xl:px-12
        "
      >
        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
          className="
            mb-6
            text-xs
            uppercase
            tracking-[0.18em]
            text-white/55
          "
        >
          {
            projectsPageContent.cta.label
          }
        </motion.p>


        <TransitionLink
          href={
            projectsPageContent.cta.href
          }
          className="
            group
            block
            border-b
            border-white/20
            py-7
          "
        >
          <div
            className="
              flex
              items-center
              justify-between
              gap-6
            "
          >
            <motion.span
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                ease: [
                  0.22,
                  1,
                  0.36,
                  1,
                ],
              }}
              className="
                text-4xl
                font-medium
                tracking--0.05em
                transition-transform
                duration-500

                group-hover:translate-x-3

                sm:text-5xl

                md:text-6xl

                lg:text-7xl
              "
            >
              {
                projectsPageContent.cta.heading
              }
            </motion.span>

            <span
              className="
                shrink-0
                text-2xl
                text-white/55

                sm:text-3xl
              "
            >
              →
            </span>
          </div>


          {/* CTA LABEL */}
          <p
            className="
              mt-3
              text-xs
              text-white/55
            "
          >
            {
              projectsPageContent.cta.linkLabel
            }
          </p>
        </TransitionLink>
      </section>


      {/* ==================================================
          FOOTER
      ================================================== */}

      <footer
        className="
          flex
          flex-col
          gap-4
          border-t
          border-white/20
          px-5
          py-7
          text-xs
          text-white/55

          sm:px-6

          md:flex-row
          md:items-center
          md:justify-between
          md:px-8

          lg:px-10

          xl:px-12
        "
      >
        <span>
          {siteConfig.name} —{" "}
          {siteConfig.role}
        </span>

        <span>
          {siteConfig.year} /{" "}
          {siteConfig.location}
        </span>
      </footer>
    </>
  );
}


// ======================================================
// PROJECT TYPE
//
// LOGIC - JANGAN DIUBAH
//
// Type otomatis mengikuti data/projects.ts.
// ======================================================

type Project =
  (typeof projects)[number];


// ======================================================
// PROJECT CARD
//
// TAMPILAN SATU PROJECT.
//
// KONTEN:
// data/projects.ts
// ======================================================

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  // ====================================================
  // LAYOUT ASIMETRIS DESKTOP
  //
  // 4 project pertama mempunyai pola editorial khusus.
  //
  // Jika project lebih dari 4,
  // project berikutnya memakai layout default.
  // ====================================================

  // ======================================================
// LAYOUT PROJECT OTOMATIS
//
// Project 01-04:
// memakai layout editorial utama.
//
// Project 05 dst:
// dibuat 2 kolom.
//
// Jika jumlah project tambahan ganjil,
// project terakhir otomatis dibuat lebih lebar
// dan berada di tengah.
//
// LOGIC - JANGAN DIUBAH
// ======================================================

// ======================================================
// LAYOUT PROJECT OTOMATIS
//
// Project 01-04:
// memakai layout editorial utama.
//
// Project 05 dst:
// dibuat 2 kolom.
//
// Jika jumlah project tambahan ganjil,
// project terakhir otomatis dibuat lebih lebar
// dan berada di tengah.
//
// LOGIC - JANGAN DIUBAH
// ======================================================

const layoutClasses = [
  "md:col-span-2 lg:col-span-8",

  "md:col-span-1 lg:col-span-5 lg:col-start-8 lg:mt-28",

  "md:col-span-1 lg:col-span-5 lg:col-start-1",

  "md:col-span-2 lg:col-span-7 lg:col-start-6 lg:mt-16",
];


// ======================================================
// PENTING:
//
// Harus menggunakan "let", bukan "const",
// karena nilainya dapat berubah untuk project ke-5
// dan seterusnya.
// ======================================================

let layoutClass =
  layoutClasses[index];


if (!layoutClass) {
  // ====================================================
  // HITUNG JUMLAH PROJECT TAMBAHAN
  //
  // Empat project pertama menggunakan layout editorial.
  // Project setelahnya dihitung sebagai extra project.
  // ====================================================

  const extraProjectCount =
    projects.length - 4;


  const isLastProject =
    index === projects.length - 1;


  const hasOddExtraProject =
    extraProjectCount % 2 !== 0;


  // ====================================================
  // PROJECT TERAKHIR JIKA JUMLAH EXTRA GANJIL
  //
  // Contoh:
  //
  // 5 project:
  //
  //       PROJECT 05
  //
  // Sedangkan 6 project:
  //
  // PROJECT 05    PROJECT 06
  // ====================================================

  if (
    isLastProject &&
    hasOddExtraProject
  ) {
    layoutClass =
      "md:col-span-2 lg:col-span-8 lg:col-start-3";
  } else {
    layoutClass =
      "md:col-span-1 lg:col-span-6";
  }
}


  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 55,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: 0.85,
        delay:
          Math.min(
            index * 0.04,
            0.16
          ),
        ease: [
          0.22,
          1,
          0.36,
          1,
        ],
      }}
      className={
        layoutClass
      }
    >
      <TransitionLink
        href={`/projects/work/${project.slug}`}
        data-cursor="view"
        className="
          group
          block
        "
      >
        {/* ==================================================
            THUMBNAIL
        ================================================== */}

        <div
          className="
            relative
            aspect-4/3
            overflow-hidden
            bg-neutral-900
          "
        >
          {project.mediaType === "photo" && project.photos?.length ? (
            <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 gap-1">
              {project.photos.slice(0, 4).map((photo) => (
                <div key={photo.src} className="relative overflow-hidden">
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="(max-width: 767px) 50vw, (max-width: 1023px) 25vw, 35vw"
                    style={{ objectPosition: photo.position ?? "center" }}
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
              ))}
            </div>
          ) : (
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              priority={index === 0}
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 70vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          )}


          {/* IMAGE OVERLAY */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute
              inset-0
              bg-black/0
              transition-colors
              duration-500

              group-hover:bg-black/10
            "
          />

          <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:bottom-5 sm:left-5">
            {project.mediaType === "video" ? (
              <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 fill-current">
                <path d="M3 2.2v7.6L9.4 6 3 2.2Z" />
              </svg>
            ) : null}
            {project.mediaType === "video"
              ? "Tonton video"
              : `Lihat ${project.photos?.length ?? 1} foto`}
          </span>
        </div>


        {/* ==================================================
            PROJECT INFO
        ================================================== */}

        <div
          className="
            mt-4
            grid
            grid-cols-[1fr_auto]
            gap-5

            md:mt-5
          "
        >
          <div>
            {/* NUMBER */}
            <p
              className="
                mb-2
                text-xs
                text-white/55
              "
            >
              {
                getProjectNumber(index)
              }
            </p>


            {/* TITLE */}
            <h2
              className="
                text-2xl
                font-medium
                tracking-[-0.04em]
                transition-transform
                duration-500

                group-hover:translate-x-1

                sm:text-3xl

                lg:text-4xl
              "
            >
              {
                project.title
              }
            </h2>


            {/* CATEGORY */}
            <p
              className="
                mt-2
                text-xs
                text-white/55

                sm:text-sm
              "
            >
              {
                project.category
              }
            </p>
          </div>


          {/* YEAR */}
          {project.year ? <span
            className="
              pt-1
              text-xs
              text-white/55

              sm:text-sm
            "
          >
            {project.year}
          </span> : null}
        </div>
      </TransitionLink>
    </motion.article>
  );
}
