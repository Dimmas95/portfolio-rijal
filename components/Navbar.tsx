"use client";

// ======================================================
// NAVBAR
//
// TAMPILAN / LOGIC
//
// KONTEN NAVIGASI:
// data/navigation.ts
//
// IDENTITAS:
// data/site.ts
// ======================================================

import {
  AnimatePresence,
  motion,
} from "motion/react";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  usePathname,
} from "next/navigation";

import TransitionLink from "@/components/TransitionLink";

import { navigationItems } from "@/data/navigation";
import { siteConfig } from "@/data/site";


export default function Navbar() {
  const pathname =
    usePathname();

  const [
    menuOpen,
    setMenuOpen,
  ] = useState(false);

  const menuButtonRef =
    useRef<HTMLButtonElement>(null);

  const menuDialogRef =
    useRef<HTMLDivElement>(null);


  // ====================================================
  // LOCK SCROLL SAAT MOBILE MENU DIBUKA
  // ====================================================

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow =
        "";
    };
  }, [menuOpen]);


  // ====================================================
  // TUTUP MOBILE MENU DENGAN TOMBOL ESCAPE
  // ====================================================

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab") {
        const focusable = menuDialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        if (!focusable?.length) {
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);


  // ====================================================
  // MENU AKTIF
  // ====================================================

  function isActive(
    href: string
  ) {
    if (
      href === "/#portfolio"
    ) {
      return pathname === "/";
    }

    return pathname === href;
  }


  return (
    <>
      {/* ==================================================
          NAVBAR DESKTOP / MOBILE HEADER
      ================================================== */}

      <header
        className="
          sticky
          top-0
          z-100
          flex
          items-center
          justify-between
          border-b
          border-white/10
          bg-[#080a0c]/75
          backdrop-blur-md
          px-5
          py-5

          sm:px-6
          md:px-8
          lg:px-10
          xl:px-12
        "
      >
        {/* LOGO / INITIAL */}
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


        {/* DESKTOP MENU */}
        <nav
          className="
            hidden
            items-center
            gap-5
            text-xs

            md:flex

            lg:gap-8
            lg:text-sm
          "
        >
          {navigationItems.map(
            (item) => {
              const active =
                isActive(
                  item.href
                );

              return (
                <TransitionLink
                  key={
                    item.label
                  }
                  href={
                    item.href
                  }
                  aria-current={
                    active
                      ? "page"
                      : undefined
                  }
                  className={`
                    transition-opacity
                    duration-300
                    hover:opacity-50

                    ${
                      active
                        ? "text-white"
                        : "text-white/60"
                    }
                  `}
                >
                  {item.label}
                </TransitionLink>
              );
            }
          )}
        </nav>


        {/* MOBILE BUTTON */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() =>
            setMenuOpen(true)
          }
          className="
            text-xs
            uppercase
            tracking-[0.15em]

            md:hidden
          "
          aria-label="Open navigation menu"
          aria-controls="mobile-navigation"
          aria-expanded={
            menuOpen
          }
        >
          Menu
        </button>
      </header>


      {/* ==================================================
          MOBILE FULLSCREEN MENU
      ================================================== */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuDialogRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{
              y: "-100%",
            }}
            animate={{
              y: 0,
            }}
            exit={{
              y: "-100%",
            }}
            transition={{
              duration: 0.75,
              ease: [
                0.76,
                0,
                0.24,
                1,
              ],
            }}
            className="
              fixed
              inset-0
              z-9000
              flex
              min-h-dvh
              flex-col
              bg-[#f2f2ed]
              text-black

              md:hidden
            "
          >
            {/* HEADER MOBILE */}
            <div className="flex items-center justify-between px-5 py-5 sm:px-6">
              <span className="text-lg font-semibold tracking-tight">
                {siteConfig.initial}
              </span>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="text-xs uppercase tracking-[0.15em]"
                aria-label="Close navigation menu"
                autoFocus
              >
                Close
              </button>
            </div>


            {/* MOBILE LINKS */}
            <nav className="flex flex-1 flex-col justify-center px-5 sm:px-6">
              {navigationItems.map(
                (
                  item,
                  index
                ) => {
                  const active =
                    isActive(
                      item.href
                    );

                  return (
                    <motion.div
                      key={
                        item.label
                      }
                      initial={{
                        opacity: 0,
                        y: 35,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration:
                          0.65,

                        delay:
                          0.15 +
                          index *
                            0.07,

                        ease: [
                          0.22,
                          1,
                          0.36,
                          1,
                        ],
                      }}
                      className="border-b border-black/20"
                    >
                      <TransitionLink
                        href={
                          item.href
                        }
                        aria-current={active ? "page" : undefined}
                        onClick={() =>
                          setMenuOpen(
                            false
                          )
                        }
                        className="
                          group
                          grid
                          grid-cols-[40px_1fr_28px]
                          items-center
                          py-5

                          sm:grid-cols-[45px_1fr_30px]
                        "
                      >
                        <span
                          className={`
                            text-xs

                            ${
                              active
                                ? "text-black"
                                : "text-black/60"
                            }
                          `}
                        >
                          {
                            item.number
                          }
                        </span>

                        <span
                          className={`
                            text-[10vw]
                            font-medium
                            uppercase
                            leading-none
                            tracking-[-0.055em]
                            transition-transform
                            duration-500

                            group-hover:translate-x-2

                            ${
                              active
                                ? "text-black"
                                : "text-black/80"
                            }
                          `}
                        >
                          {
                            item.label
                          }
                        </span>

                        <span className="text-right text-lg text-black/30">
                          ↗
                        </span>
                      </TransitionLink>
                    </motion.div>
                  );
                }
              )}
            </nav>


            {/* ==================================================
                IDENTITAS MOBILE MENU

                Sekarang mengambil data dari site.ts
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
                duration: 0.7,
                delay: 0.55,
              }}
              className="
                flex
                items-end
                justify-between
                gap-6
                border-t
                border-black/20
                px-5
                py-5

                sm:px-6
              "
            >
              <div>
                <p className="text-sm font-medium">
                  {
                    siteConfig.name
                  }
                </p>

                <p className="mt-1 text-xs text-black/60">
                  {
                    siteConfig.role
                  }
                </p>
              </div>

              <div className="text-right text-xs text-black/60">
                <p>
                  {
                    siteConfig.location
                  }
                </p>

                <p>
                  {
                    siteConfig.year
                  }
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
