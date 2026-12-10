"use client";

// ======================================================
// EXPERIENCE CONTENT
//
// TAMPILAN / ANIMASI HALAMAN EXPERIENCE
//
// PENTING:
// KONTEN TIDAK DIEDIT DI FILE INI.
//
// Untuk mengganti:
// - Judul halaman
// - Intro
// - Tahun pengalaman
// - Jabatan
// - Perusahaan
// - Deskripsi
// - Skill
// - Collaborative Experience
// - CTA
//
// buka:
// data/experience.ts
//
// Untuk mengganti:
// - Nama
// - Profesi
// - Lokasi
// - Tahun portfolio
//
// buka:
// data/site.ts
// ======================================================


// ======================================================
// IMPORT
// ======================================================

import { motion } from "motion/react";

import TransitionLink from "@/components/TransitionLink";

import { experienceContent } from "@/data/experience";
import { siteConfig } from "@/data/site";


// ======================================================
// KOMPONEN UTAMA
// ======================================================

export default function ExperienceContent() {
  return (
    <>
      {/* ==================================================
          HERO

          KONTEN:
          data/experience.ts

          Menggunakan:
          - pageLabel
          - sideLabel
          - titleTop
          - titleBottom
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
        {/* HEADER KECIL */}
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
          {/* LABEL HALAMAN */}
          <span className="text-xs uppercase tracking-[0.15em] text-white/50 sm:text-sm">
            {experienceContent.pageLabel}
          </span>

          {/* LABEL KANAN */}
          <span className="text-right text-xs text-white/55 sm:text-sm">
            {experienceContent.sideLabel}
          </span>
        </motion.div>


        {/* ==================================================
            JUDUL BARIS PERTAMA
        ================================================== */}

        <div className="overflow-hidden">
          <motion.h1
            aria-label={experienceContent.accessibleTitle}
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
              text-[16vw]
              font-medium
              leading-[0.8]
              tracking-[-0.075em]

              sm:text-[15vw]

              md:text-[12vw]

              lg:text-[10.5vw]

              xl:text-[9.5vw]

              2xl:text-[8.5vw]
            "
          >
            {experienceContent.titleTop}
          </motion.h1>
        </div>


        {/* ==================================================
            JUDUL BARIS KEDUA
        ================================================== */}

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
              ease: [0.22, 1, 0.36, 1],
            }}
            className="
              text-[16vw]
              font-medium
              leading-[0.8]
              tracking-[-0.075em]

              sm:text-[15vw]

              md:text-[12vw]

              lg:text-[10.5vw]

              xl:text-[9.5vw]

              2xl:text-[8.5vw]
            "
          >
            {experienceContent.titleBottom}
          </motion.div>
        </div>
      </section>


      {/* ==================================================
          INTRO

          KONTEN:
          data/experience.ts

          - introLabel
          - intro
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
        {/* LABEL INTRO */}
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
          className="text-xs uppercase tracking-[0.18em] text-white/55"
        >
          {experienceContent.introLabel}
        </motion.p>


        {/* DESKRIPSI INTRO */}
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
            ease: [0.22, 1, 0.36, 1],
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
          {experienceContent.intro}
        </motion.p>
      </section>


      {/* ==================================================
          EXPERIENCE LIST

          KONTEN:
          data/experience.ts
          → experiences[]

          Untuk menambah pengalaman baru,
          cukup tambah object baru di array tersebut.

          Tidak perlu menambah komponen di file ini.
      ================================================== */}

      <section
        className="
          border-t
          border-white/20
          px-5

          sm:px-6

          md:px-8

          lg:px-10

          xl:px-12
        "
      >
        {experienceContent.experiences.map(
          (experience, index) => (
            <ExperienceItem
              key={`${experience.role}-${experience.company}-${experience.period}`}
              experience={experience}
              index={index}
            />
          )
        )}
      </section>


      {/* ==================================================
          COLLABORATIVE EXPERIENCE

          KONTEN:
          data/experience.ts
          → collaborativeExperience.items[]

          Nomor dibuat otomatis dari urutan array.
          Periode dan tag berasal dari data setiap item.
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
            gap-10

            md:grid-cols-[0.55fr_1.45fr]
            md:gap-12

            lg:grid-cols-[0.7fr_2fr]
            lg:gap-14
          "
        >
          {/* LABEL */}
          <p className="text-xs uppercase tracking-[0.18em] text-white/55">
            {experienceContent.collaborativeExperience.label}
          </p>


          {/* EXPERIENCE POINTS */}
          <div className="border-t border-white/20">
            {experienceContent.collaborativeExperience.items.map(
              (item, index) => (
                <motion.article
                  key={`${item.title}-${index}`}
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
                  }}
                  transition={{
                    duration: 0.75,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    grid
                    gap-5
                    border-b
                    border-white/20
                    py-8

                    sm:grid-cols-[110px_1fr]

                    md:grid-cols-[130px_0.8fr_1.2fr]
                    md:gap-8
                    md:py-10
                  "
                >
                  {/* NOMOR OTOMATIS + PERIODE */}
                  <div className="flex items-center justify-between gap-6 sm:block">
                    <span className="text-xs text-white/55">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {item.period && (
                      <p className="text-xs tracking-wide text-white/55 sm:mt-4 sm:leading-relaxed">
                        {item.period}
                      </p>
                    )}
                  </div>

                  <h3
                    className="
                      text-2xl
                      font-medium
                      tracking-[-0.035em]

                      md:text-3xl
                    "
                  >
                    {item.title}
                  </h3>

                  <div
                    className="
                      sm:col-start-2

                      md:col-start-auto
                    "
                  >
                    <p className="text-sm leading-relaxed text-white/55 md:text-base">
                      {item.description}
                    </p>

                    {item.services && item.services.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {item.services.map((service, serviceIndex) => (
                          <span
                            key={`${service}-${serviceIndex}`}
                            className="
                              rounded-full
                              border
                              border-white/20
                              px-3
                              py-1.5
                              text-[11px]
                              text-white/55

                              sm:px-4
                              sm:py-2
                              sm:text-xs
                            "
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.article>
              )
            )}
          </div>
        </div>
      </section>


      {/* ==================================================
          CTA / CONTINUE EXPLORING

          KONTEN:
          data/experience.ts
          → cta

          Link dibuat otomatis dari array cta.links.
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
        {/* LABEL */}
        <p className="mb-8 text-xs uppercase tracking-[0.18em] text-white/55">
          {experienceContent.cta.label}
        </p>


        {/* ==================================================
            CTA LINKS

            Karena berasal dari data,
            nanti kita bisa menambah/mengurangi link
            tanpa mengubah layout.
        ================================================== */}

        {experienceContent.cta.links.map((link) => (
          <TransitionLink
            key={link.href}
            href={link.href}
            className="
              group
              block
              border-b
              border-white/20
              py-7
            "
          >
            <div className="flex items-center justify-between gap-6">
              <span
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
                {link.label}
              </span>

              <span className="shrink-0 text-2xl text-white/55 sm:text-3xl">
                →
              </span>
            </div>
          </TransitionLink>
        ))}
      </section>


      {/* ==================================================
          FOOTER

          KONTEN:
          data/site.ts

          Jadi nama/profesi/lokasi/tahun tidak perlu
          ditulis ulang pada halaman Experience.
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
          {siteConfig.name} — {siteConfig.role}
        </span>

        <span>
          {siteConfig.year} / {siteConfig.location}
        </span>
      </footer>
    </>
  );
}


// ======================================================
// TYPE EXPERIENCE
//
// LOGIC - JANGAN DIUBAH
//
// Type otomatis mengikuti struktur yang ada pada:
//
// data/experience.ts
// ======================================================

type Experience =
  (typeof experienceContent.experiences)[number];


// ======================================================
// EXPERIENCE ITEM
//
// MESIN TAMPILAN SATU RIWAYAT PENGALAMAN.
//
// KONTEN TIDAK DIEDIT DI SINI.
//
// Semua isi berasal dari:
// data/experience.ts
// ======================================================

function ExperienceItem({
  experience,
  index,
}: {
  experience: Experience;
  index: number;
}) {
  return (
    <motion.article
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
        amount: 0.15,
      }}
      transition={{
        duration: 0.8,

        // Sedikit stagger antara item
        delay: index * 0.05,

        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        grid
        gap-8
        border-b
        border-white/20
        py-12

        md:grid-cols-[0.5fr_1.5fr]
        md:gap-10
        md:py-16

        lg:grid-cols-[0.7fr_2fr]
        lg:gap-14
        lg:py-20
      "
    >
      {/* ==================================================
          KOLOM KIRI
          Nomor + periode
      ================================================== */}

      <div
        className="
          lg:sticky
          lg:top-10
          lg:self-start
        "
      >
        {/* NOMOR */}
        <span className="text-xs text-white/55">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* PERIODE */}
        <p className="mt-5 text-sm tracking-wide text-white/50">
          {experience.period}
        </p>
      </div>


      {/* ==================================================
          KOLOM KANAN
          Jabatan, perusahaan, deskripsi, services
      ================================================== */}

      <div>
        {/* JABATAN */}
        <h2
          className="
            text-3xl
            font-medium
            tracking-[-0.045em]

            sm:text-4xl

            md:text-5xl

            lg:text-6xl
          "
        >
          {experience.role}
        </h2>


        {/* PERUSAHAAN / STATUS */}
        <p className="mt-3 text-base text-white/55 md:text-lg">
          {experience.company}
        </p>


        {/* DESKRIPSI */}
        <p
          className="
            mt-8
            max-w-3xl
            text-base
            leading-relaxed
            text-white/60

            md:mt-10
            md:text-lg

            lg:text-xl
          "
        >
          {experience.description}
        </p>


        {/* ==================================================
            SERVICES / SKILLS

            Dibuat otomatis berdasarkan array:
            services[]
        ================================================== */}

        {experience.services.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2 md:mt-10">
            {experience.services.map((service, serviceIndex) => (
              <span
                key={`${service}-${serviceIndex}`}
                className="
                  rounded-full
                  border
                  border-white/20
                  px-3
                  py-1.5
                  text-[11px]
                  text-white/55

                  sm:px-4
                  sm:py-2
                  sm:text-xs
                "
              >
                {service}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}
