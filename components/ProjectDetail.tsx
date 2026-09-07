"use client";

// ======================================================
// PROJECT DETAIL
//
// TEMPLATE UNTUK SEMUA HALAMAN DETAIL PROJECT.
//
// CONTOH:
//
// /projects/work/project-01
// /projects/work/project-02
// /projects/work/project-03
//
// DATA PROJECT:
// data/projects.ts
//
// TEKS INTERFACE:
// data/project-detail.ts
//
// IDENTITAS:
// data/site.ts
//
// KONTEN TIDAK DIEDIT DI FILE INI.
// ======================================================

import { motion } from "motion/react";
import Image from "next/image";

import TransitionLink from "@/components/TransitionLink";

import type { Project } from "@/data/projects";

import { projectDetailContent } from "@/data/project-detail";
import { siteConfig } from "@/data/site";
import { getProjectNumber } from "@/lib/projectNumber";


// ======================================================
// PROPS
//
// LOGIC - JANGAN DIUBAH
// ======================================================

type ProjectDetailProps = {
  project: Project;

  // Index menentukan nomor otomatis
  projectIndex: number;

  previousProject: Project;

  nextProject: Project;

  // Previous/Next hanya ditampilkan
  // jika project lebih dari satu.
  showProjectNavigation: boolean;
};


// ======================================================
// COMPONENT
// ======================================================

export default function ProjectDetail({
  project,
  projectIndex,
  previousProject,
  nextProject,
  showProjectNavigation,
}: ProjectDetailProps) {
  return (
    <main className="site-shell min-h-screen text-white">
      {/* ==================================================
          TOP NAVIGATION
      ================================================== */}

      <header
        className="
          flex
          items-center
          justify-between
          gap-6
          px-5
          py-5

          sm:px-6

          md:px-8
          md:py-6

          lg:px-10

          xl:px-12
        "
      >
        {/* LOGO */}
        <TransitionLink
          href="/"
          className="
            text-lg
            font-semibold
            tracking-tight
            transition-opacity
            duration-300

            hover:opacity-50
          "
        >
          {siteConfig.initial}
        </TransitionLink>


        {/* BACK */}
        <TransitionLink
          href="/#portfolio"
          className="
            group
            flex
            items-center
            gap-2
            text-xs
            text-white/50
            transition-colors
            duration-300

            hover:text-white

            sm:text-sm
          "
        >
          <span
            className="
              transition-transform
              duration-300

              group-hover:-translate-x-1
            "
          >
            ←
          </span>

          <span>
            {projectDetailContent.backLabel}
          </span>
        </TransitionLink>
      </header>


      {/* ==================================================
          PROJECT HERO

          DATA:
          data/projects.ts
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
        {/* ==================================================
            PROJECT NUMBER + YEAR
        ================================================== */}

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
            {getProjectNumber(projectIndex)} / Project
          </span>

          <span
            className="
              text-xs
              text-white/40

              sm:text-sm
            "
          >
            {project.year}
          </span>
        </motion.div>


        {/* ==================================================
            PROJECT TITLE

            Judul boleh panjang.
            Font menggunakan ukuran responsif.
        ================================================== */}

        <div className="overflow-hidden">
          <motion.h1
            initial={{
              y: "110%",
            }}
            animate={{
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              max-w-1500px
              wrap-break-words
              text-[14vw]
              font-medium
              leading-[0.82]
              tracking-[-0.065em]

              sm:text-[11vw]

              md:text-[9vw]

              lg:text-[7.5vw]

              xl:text-[6.5vw]

              2xl:text-[6vw]
            "
          >
            {project.title}
          </motion.h1>
        </div>


        {/* ==================================================
            CATEGORY + ROLE
        ================================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
            delay: 0.45,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="
            mt-10
            flex
            flex-col
            gap-2
            text-sm
            text-white/45

            sm:flex-row
            sm:items-center
            sm:gap-4

            md:mt-14
          "
        >
          <span>
            {project.category}
          </span>

          <span className="hidden sm:inline">
            /
          </span>

          <span>
            {project.role}
          </span>
        </motion.div>
      </section>


      {/* ==================================================
          VIDEO PROJECT

          youtubeId berasal dari:
          data/projects.ts

          Contoh:
          youtubeId: "abcdefghijk"

          BUKAN:
          https://youtube.com/watch?v=...
      ================================================== */}

      <section
        className="
          px-5
          pb-20

          sm:px-6

          md:px-8
          md:pb-28

          lg:px-10
          lg:pb-36

          xl:px-12
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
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
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {project.youtubeId ? (
            // ============================================
            // YOUTUBE PLAYER
            //
            // youtube-nocookie dipakai untuk embed
            // yang lebih privacy-friendly.
            // ============================================
            <div
              className="
                aspect-video
                overflow-hidden
                bg-neutral-900
              "
            >
              <iframe
                className="h-full w-full"

                src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}`}

                title={project.title}

                allow="
                  accelerometer;
                  autoplay;
                  clipboard-write;
                  encrypted-media;
                  gyroscope;
                  picture-in-picture;
                  web-share
                "

                allowFullScreen
              />
            </div>
          ) : project.mediaType === "photo" ? (
            // ============================================
            // PHOTO PROJECT
            // ============================================
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-900">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                sizes="(max-width: 767px) 100vw, 90vw"
                className="object-cover"
              />
            </div>
          ) : (
            // ============================================
            // FALLBACK JIKA VIDEO BELUM DIISI
            // ============================================
            <div
              className="
                flex
                aspect-video
                items-center
                justify-center
                bg-neutral-900
                px-6
                text-center
                text-sm
                text-white/30
              "
            >
              {projectDetailContent.videoUnavailable}
            </div>
          )}
        </motion.div>
      </section>


      {/* ==================================================
          PROJECT INFORMATION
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
        <div
          className="
            grid
            gap-14

            lg:grid-cols-[0.85fr_1.15fr]
            lg:gap-20

            xl:gap-28
          "
        >
          {/* ==================================================
              META
          ================================================== */}

          <div
            className="
              grid
              grid-cols-2
              gap-x-8
              gap-y-10

              sm:grid-cols-3

              lg:grid-cols-1
            "
          >
            {/* ROLE */}
            <ProjectMeta
              label={
                projectDetailContent
                  .information
                  .roleLabel
              }
              value={project.role}
            />


            {/* CATEGORY */}
            <ProjectMeta
              label={
                projectDetailContent
                  .information
                  .categoryLabel
              }
              value={project.category}
            />


            {/* YEAR */}
            <ProjectMeta
              label={
                projectDetailContent
                  .information
                  .yearLabel
              }
              value={project.year}
            />
          </div>


          {/* ==================================================
              PROJECT DESCRIPTION
          ================================================== */}

          <motion.div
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
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p
              className="
                mb-6
                text-xs
                uppercase
                tracking-[0.18em]
                text-white/35
              "
            >
              {
                projectDetailContent
                  .information
                  .descriptionLabel
              }
            </p>


            <p
              className="
                max-w-4xl
                text-2xl
                font-medium
                leading-[1.35]
                tracking--0.025em
                text-white/85

                sm:text-3xl

                md:text-4xl

                lg:text-[2.6rem]
              "
            >
              {project.description}
            </p>
          </motion.div>
        </div>
      </section>


      {/* ==================================================
          PREVIOUS / NEXT PROJECT

          LOGIC:
          ditentukan oleh:
          app/projects/work/[slug]/page.tsx

          Jadi ProjectDetail hanya menampilkan hasilnya.
      ================================================== */}
{showProjectNavigation && (
      <section
        className="
          grid
          border-t
          border-white/20

          md:grid-cols-2
        "
      >
        {/* ==================================================
            PREVIOUS
        ================================================== */}

        <TransitionLink
          href={`/projects/work/${previousProject.slug}`}
          data-cursor="view"
          className="
            group
            border-b
            border-white/20
            px-5
            py-14

            sm:px-6
            sm:py-16

            md:border-b-0
            md:border-r
            md:px-8
            md:py-20

            lg:px-10
            lg:py-24

            xl:px-12
          "
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.15em]
              text-white/30
            "
          >
            ←{" "}
            {
              projectDetailContent
                .navigation
                .previousLabel
            }
          </p>


          <h2
            className="
              mt-8
              wrap-break-words
              text-3xl
              font-medium
              tracking-[-0.045em]
              transition-transform
              duration-500

              group-hover:-translate-x-2

              sm:text-4xl

              lg:text-5xl
            "
          >
            {previousProject.title}
          </h2>


          <p className="mt-3 text-sm text-white/35">
            {previousProject.category} /{" "}
            {previousProject.year}
          </p>
        </TransitionLink>


        {/* ==================================================
            NEXT
        ================================================== */}

        <TransitionLink
          href={`/projects/work/${nextProject.slug}`}
          data-cursor="view"
          className="
            group
            px-5
            py-14
            text-right

            sm:px-6
            sm:py-16

            md:px-8
            md:py-20

            lg:px-10
            lg:py-24

            xl:px-12
          "
        >
          <p
            className="
              text-xs
              uppercase
              tracking-[0.15em]
              text-white/30
            "
          >
            {
              projectDetailContent
                .navigation
                .nextLabel
            }{" "}
            →
          </p>


          <h2
            className="
              mt-8
              wrap-break-words
              text-3xl
              font-medium
              tracking-[-0.045em]
              transition-transform
              duration-500

              group-hover:translate-x-2

              sm:text-4xl

              lg:text-5xl
            "
          >
            {nextProject.title}
          </h2>


          <p className="mt-3 text-sm text-white/35">
            {nextProject.category} /{" "}
            {nextProject.year}
          </p>
        </TransitionLink>
      </section>
)}

      {/* ==================================================
          FOOTER

          DATA:
          data/site.ts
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
          text-white/35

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
          {siteConfig.name} — {siteConfig.role}
        </span>

        <span>
          {siteConfig.year} / {siteConfig.location}
        </span>
      </footer>
    </main>
  );
}


// ======================================================
// PROJECT META
//
// LOGIC / TAMPILAN
//
// Digunakan untuk:
//
// Role
// Category
// Year
// ======================================================

function ProjectMeta({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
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
        duration: 0.7,
      }}
      className="
        border-t
        border-white/20
        pt-4
      "
    >
      <p
        className="
          text-xs
          uppercase
          tracking-[0.15em]
          text-white/30
        "
      >
        {label}
      </p>

      <p
        className="
          mt-3
          text-sm
          leading-relaxed
          text-white/65

          md:text-base
        "
      >
        {value}
      </p>
    </motion.div>
  );
}
