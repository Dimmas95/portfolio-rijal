"use client";

// ======================================================
// ABOUT CONTENT
//
// TAMPILAN / ANIMASI HALAMAN ABOUT
//
// KONTEN TIDAK DIEDIT DI FILE INI.
//
// Edit konten melalui:
// data/about.ts
//
// Edit identitas melalui:
// data/site.ts
// ======================================================

import { motion } from "motion/react";
import Image from "next/image";

import TransitionLink from "@/components/TransitionLink";

import { aboutContent } from "@/data/about";
import { siteConfig } from "@/data/site";


// ======================================================
// TOOL ICON
//
// File icon disimpan di public/icons/tools/.
// Path asset dikontrol dari data/about.ts supaya tool
// baru dapat ditambahkan tanpa mengubah struktur UI.
// ======================================================

function ToolIcon({
  icon,
}: {
  icon: string;
}) {
  return (
    <Image
      src={icon}
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      className="size-16 object-contain"
    />
  );
}


// ======================================================
// ABOUT PAGE CONTENT
// ======================================================

export default function AboutContent() {
  return (
    <>
      {/* ==================================================
          HERO

          KONTEN:
          data/about.ts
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
          <span className="text-xs uppercase tracking-[0.15em] text-white/50 sm:text-sm">
            {aboutContent.pageLabel}
          </span>

          <span className="text-right text-xs text-white/55 sm:text-sm">
            {siteConfig.name}
          </span>
        </motion.div>


        {/* JUDUL BARIS 1 */}
        <div className="overflow-hidden">
          <motion.h1
            aria-label={aboutContent.accessibleTitle}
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
              text-[18vw]
              font-medium
              leading-[0.8]
              tracking-[-0.075em]

              sm:text-[16vw]
              md:text-[13vw]
              lg:text-[11vw]
              xl:text-[10vw]
              2xl:text-[9vw]
            "
          >
            {aboutContent.titleTop}
          </motion.h1>
        </div>


        {/* JUDUL BARIS 2 */}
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
              text-[18vw]
              font-medium
              leading-[0.8]
              tracking-[-0.075em]

              sm:text-[16vw]
              md:text-[13vw]
              lg:text-[11vw]
              xl:text-[10vw]
              2xl:text-[9vw]
            "
          >
            {aboutContent.titleBottom}
          </motion.div>
        </div>
      </section>


      {/* ==================================================
          WHO I AM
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
          className="max-w-sm"
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e8e3]">
            <Image
              src={aboutContent.profileImage}
              alt={aboutContent.profileImageAlt}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1023px) 35vw, 28vw"
              className="object-cover grayscale"
            />

            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/10 via-transparent to-white/5" />
          </div>

          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-white/55">
            {aboutContent.introLabel}
          </p>
        </motion.div>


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
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-5xl space-y-8"
        >
          {aboutContent.introParagraphs.map(
            (paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "max-w-4xl text-3xl font-medium leading-[1.2] tracking-[-0.04em] sm:text-4xl md:text-5xl lg:text-6xl"
                    : "max-w-3xl text-lg font-normal leading-[1.6] tracking-[-0.01em] text-white/55 sm:text-xl md:text-2xl lg:text-3xl"
                }
              >
                {paragraph}
              </p>
            )
          )}
        </motion.div>
      </section>


      {/* ==================================================
          WHAT I DO / SERVICES

          Isi otomatis dari:
          aboutContent.servicesSection.services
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
            gap-12

            md:grid-cols-[0.55fr_1.45fr]

            lg:grid-cols-[0.7fr_2fr]
          "
        >
          {/* LABEL */}
          <p className="text-xs uppercase tracking-[0.18em] text-white/55">
            {aboutContent.servicesSection.label}
          </p>


          <div>
            {/* HEADING */}
            <motion.h2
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
              className="
                mb-14
                max-w-4xl
                text-3xl
                font-medium
                leading-tight
                tracking-[-0.04em]

                sm:text-4xl
                md:text-5xl
                lg:text-6xl
              "
            >
              {aboutContent.servicesSection.heading}
            </motion.h2>


            {/* SERVICES */}
            <div className="border-t border-white/20">
              {aboutContent.servicesSection.services.map(
                (service, index) => (
                  <motion.article
                    key={`${service.number}-${service.title}`}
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
                      delay: index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="
                      grid
                      gap-5
                      border-b
                      border-white/20
                      py-8

                      sm:grid-cols-[45px_1fr]

                      md:grid-cols-[55px_0.8fr_1.2fr]
                      md:gap-8
                      md:py-10
                    "
                  >
                    <span className="text-xs text-white/55">
                      {service.number}
                    </span>

                    <h3
                      className="
                        text-2xl
                        font-medium
                        tracking-[-0.035em]

                        md:text-3xl
                      "
                    >
                      {service.title}
                    </h3>

                    <p
                      className="
                        text-sm
                        leading-relaxed
                        text-white/55

                        sm:col-start-2

                        md:col-start-auto
                        md:text-base
                      "
                    >
                      {service.description}
                    </p>
                  </motion.article>
                )
              )}
            </div>
          </div>
        </div>
      </section>


      {/* ==================================================
          SKILLS / TOOLS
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
        <p className="mb-10 text-xs uppercase tracking-[0.18em] text-white/55">
          {aboutContent.skills.label}
        </p>


        <div
          className="
            grid
            gap-px
            bg-white/20

            md:grid-cols-2

            xl:grid-cols-4
          "
        >
          {aboutContent.skills.items.map(
            (item, index) => (
              <motion.article
                key={`${item.number}-${item.title}`}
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
                  flex
                  min-h-300px
                  flex-col
                  bg-black
                  p-6

                  sm:p-8

                  md:min-h-320px

                  lg:min-h-360px
                  lg:p-10
                "
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="text-xs text-white/55">
                    {item.number}
                  </span>

                  <ToolIcon icon={item.icon} />
                </div>

                <h3
                  className="
                    mt-auto
                    pt-16
                    text-2xl
                    font-medium
                    tracking-[-0.04em]

                    md:mt-20
                    md:text-3xl

                    lg:text-4xl
                  "
                >
                  {item.title}
                </h3>

                {item.description && (
                  <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/50 md:text-base">
                    {item.description}
                  </p>
                )}
              </motion.article>
            )
          )}
        </div>
      </section>


      {/* ==================================================
          CTA

          Link otomatis dari:
          data/about.ts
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
        <p className="mb-8 text-xs uppercase tracking-[0.18em] text-white/55">
          {aboutContent.cta.label}
        </p>

        {aboutContent.cta.links.map((link) => (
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

          Data:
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
