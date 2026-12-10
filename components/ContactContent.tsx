"use client";

// ======================================================
// CONTACT CONTENT
//
// TAMPILAN / ANIMASI HALAMAN CONTACT
//
// KONTEN TIDAK DIEDIT DI FILE INI.
//
// Edit:
// - Email
// - Instagram
// - WhatsApp
// - Availability
// - Informasi tambahan
//
// melalui:
// data/contact.ts
//
// Edit identitas:
// data/site.ts
// ======================================================

import { motion } from "motion/react";

import { contactContent } from "@/data/contact";
import { siteConfig } from "@/data/site";


// ======================================================
// CONTACT PAGE
// ======================================================

export default function ContactContent() {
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
          <span className="text-xs uppercase tracking-[0.15em] text-white/50 sm:text-sm">
            {contactContent.pageLabel}
          </span>

          <span className="text-right text-xs text-white/55 sm:text-sm">
            {contactContent.sideLabel}
          </span>
        </motion.div>


        {/* JUDUL 1 */}
        <div className="overflow-hidden">
          <motion.h1
            aria-label={contactContent.accessibleTitle}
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
              text-[17vw]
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
            {contactContent.titleTop}
          </motion.h1>
        </div>


        {/* JUDUL 2 */}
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
              text-[17vw]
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
            {contactContent.titleBottom}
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
        <p className="text-xs uppercase tracking-[0.18em] text-white/55">
          {contactContent.introLabel}
        </p>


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
  className="min-w-0"
>
  {/* ==================================================
      INTRO UTAMA

      KONTEN:
      data/contact.ts
  ================================================== */}

  <p
    className="
      max-w-5xl
      break-words
      text-2xl
      font-medium
      leading-[1.2]
      tracking-[-0.035em]

      sm:text-3xl
      md:text-4xl
      lg:text-5xl
    "
  >
    {contactContent.introMain}
  </p>


  {/* ==================================================
      INTRO SEKUNDER

      Dipisahkan dari intro utama agar tidak
      saling bertumpuk pada layar desktop.
  ================================================== */}

  <p
    className="
      mt-3
      max-w-5xl
      break-words
      text-2xl
      font-medium
      leading-[1.2]
      tracking-[-0.035em]
      text-white/55

      sm:mt-4
      sm:text-3xl

      md:text-4xl

      lg:mt-5
      lg:text-5xl
    "
  >
    {contactContent.introSecondary}
  </p>
</motion.div>
      </section>


      {/* ==================================================
          CONTACT LINKS

          Semua item otomatis berasal dari:
          data/contact.ts → links[]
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
        {contactContent.links.map(
          (link, index) => (
            <ContactLink
              key={`${link.number}-${link.label}`}
              link={link}
              index={index}
            />
          )
        )}
      </section>


      {/* ==================================================
          AVAILABILITY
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

            lg:grid-cols-[0.7fr_2fr]
          "
        >
          {/* LABEL */}
          <p className="text-xs uppercase tracking-[0.18em] text-white/55">
            {contactContent.availability.label}
          </p>


          {/* CONTENT */}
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
                max-w-4xl
                text-3xl
                font-medium
                leading-[1.18]
                tracking-[-0.04em]

                sm:text-4xl
                md:text-5xl
                lg:text-6xl
              "
            >
              {contactContent.availability.text}
            </p>


            {/* STATUS */}
            <div className="mt-10 flex items-center gap-3 text-sm text-white/50">
              <span
                aria-hidden="true"
                className="
                  h-2
                  w-2
                  shrink-0
                  rounded-full
                  bg-white
                "
              />

              <span>
                {contactContent.availability.status}
              </span>
            </div>
          </motion.div>
        </div>
      </section>


      {/* ==================================================
          INFORMATION

          Data:
          contactContent.information[]
      ================================================== */}

      <section
        className="
          border-t
          border-white/20
          px-5
          py-16

          sm:px-6

          md:px-8
          md:py-20

          lg:px-10
          lg:py-24

          xl:px-12
        "
      >
        <div
          className="
            grid
            gap-8

            sm:grid-cols-2

            md:grid-cols-3
          "
        >
          {contactContent.information.map(
            (item) => (
              <div
                key={item.label}
                className="
                  border-t
                  border-white/20
                  pt-4
                "
              >
                <p className="text-xs uppercase tracking-[0.15em] text-white/55">
                  {item.label}
                </p>

                <p className="mt-3 text-sm text-white/65 md:text-base">
                  {item.value}
                </p>
              </div>
            )
          )}
        </div>
      </section>


      {/* ==================================================
          FOOTER

          Data identitas:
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


// ======================================================
// TYPE CONTACT LINK
//
// LOGIC - JANGAN DIUBAH
// ======================================================

type ContactLinkType =
  (typeof contactContent.links)[number];


// ======================================================
// CONTACT ICON
//
// Icon outline lokal agar visual tetap ringan dan tidak
// membutuhkan dependency tambahan.
// ======================================================

function ContactIcon({
  label,
}: {
  label: string;
}) {
  const common = "size-4 stroke-current";

  if (label === "Email") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className={common} fill="none" strokeWidth="1.5" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={common} fill="none" strokeWidth="1.5" aria-hidden="true">
      <path d="M20.5 11.3a8.5 8.5 0 0 1-12.8 7.4L4 20l1.3-3.5A8.5 8.5 0 1 1 20.5 11.3Z" />
      <path d="M8.5 8.8c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c.7 1.2 1.7 2.1 2.9 2.7l.5-.6c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.6v.4c0 .4-.1.7-.5.9-.4.2-1 .3-1.5.1-2.8-.8-5-3-5.9-5.7-.2-.6-.1-1.3.1-1.8Z" />
    </svg>
  );
}


// ======================================================
// CONTACT LINK
//
// Menentukan otomatis apakah link perlu dibuka
// di tab baru.
//
// https://... → tab baru
// mailto:...    → aplikasi email
// ======================================================

function ContactLink({
  link,
  index,
}: {
  link: ContactLinkType;
  index: number;
}) {
  const external =
    link.href.startsWith("http://") ||
    link.href.startsWith("https://");


  return (
    <motion.a
      href={link.href}

      target={
        external
          ? "_blank"
          : undefined
      }

      rel={
        external
          ? "noopener noreferrer"
          : undefined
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
        amount: 0.2,
      }}

      transition={{
        duration: 0.75,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}

      className="
        group
        grid
        gap-5
        border-b
        border-white/20
        py-9

        sm:grid-cols-[45px_1fr_auto]
        sm:items-center
        sm:gap-8

        md:grid-cols-[55px_0.8fr_1.2fr_auto]
        md:py-12
      "
    >
      {/* NOMOR */}
      <span className="text-xs text-white/55">
        {link.number}
      </span>


      {/* LABEL */}
      <span
        className="
          flex
          items-center
          gap-3
          text-sm
          uppercase
          tracking-[0.12em]
          text-white/55
        "
      >
        <span className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:text-white/70">
          <ContactIcon label={link.label} />
        </span>
        {link.label}
      </span>


      {/* VALUE */}
      <span
        className="
          break-all
          text-2xl
          font-medium
          tracking-[-0.035em]
          transition-transform
          duration-500

          group-hover:translate-x-2

          sm:col-span-2
          sm:col-start-2

          md:col-span-1
          md:col-start-auto
          md:text-3xl

          lg:text-4xl
        "
      >
        {link.value}
      </span>


      {/* ARROW */}
      <span
        className="
          hidden
          text-2xl
          text-white/55

          md:block
        "
      >
        ↗
      </span>
    </motion.a>
  );
}
