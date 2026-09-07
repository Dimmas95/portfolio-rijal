"use client";

// ======================================================
// HERO HOMEPAGE
//
// TAMPILAN / ANIMASI
//
// KONTEN TIDAK DIEDIT DI FILE INI.
//
// Edit konten melalui:
//
// data/home.ts
// data/site.ts
// ======================================================

import { motion } from "motion/react";

import { homeContent } from "@/data/home";
import { siteConfig } from "@/data/site";


export default function Hero() {
  return (
    <section
      className="
        flex
        min-h-[calc(100svh-68px)]
        flex-col
        justify-between
        px-5
        pb-6

        sm:px-6

        md:min-h-[calc(100svh-76px)]
        md:px-8
        md:pb-8

        lg:px-10

        xl:px-12
      "
    >
      {/* ==================================================
          JUDUL HERO

          DATA:
          data/home.ts
      ================================================== */}

      <div className="flex flex-1 items-center py-10 md:py-12 lg:py-16">
        <div className="w-full overflow-hidden">
          <motion.h1
            initial={{
              opacity: 0,
              y: 80,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              ease: [
                0.22,
                1,
                0.36,
                1,
              ],
            }}
            className="
              text-[20vw]
              font-semibold
              leading-[0.78]
              tracking-[-0.075em]

              sm:text-[19vw]

              md:text-[17vw]
              md:leading-[0.77]

              lg:text-[15.5vw]

              xl:text-[14.5vw]

              2xl:text-[13.5vw]
            "
          >
            {homeContent.hero.titleTop}

            <br />

            {homeContent.hero.titleBottom}
          </motion.h1>
        </div>
      </div>


      {/* ==================================================
          INFORMASI HERO BAWAH
      ================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          ease: [
            0.22,
            1,
            0.36,
            1,
          ],
        }}
        className="
          flex
          flex-col
          gap-5
          border-t
          border-white/30
          pt-5

          md:grid
          md:grid-cols-[1fr_auto]
          md:items-end
          md:gap-12
        "
      >
        {/* DESKRIPSI */}
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.16em] text-white/45 md:text-sm">
            {siteConfig.role}
          </p>

          <p
            className="
              max-w-xl
              text-sm
              leading-relaxed
              text-white/70

              md:text-[15px]

              lg:max-w-2xl
              lg:text-base
            "
          >
            {homeContent.hero.description}
          </p>
        </div>


        {/* TAHUN / LOKASI */}
        <div className="whitespace-nowrap text-xs text-white/50 md:text-sm">
          {siteConfig.year} /{" "}
          {siteConfig.location}
        </div>
      </motion.div>
    </section>
  );
}
