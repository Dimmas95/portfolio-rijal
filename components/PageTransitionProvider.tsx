"use client";

// ======================================================
// IMPORT
// ======================================================

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { usePathname, useRouter } from "next/navigation";
import {
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";


// ======================================================
// PAGE TRANSITION PROVIDER
//
// LOGIC UTAMA - SEBAIKNYA JANGAN DIUBAH
//
// File ini mengatur animasi perpindahan antar halaman.
//
// Contoh:
//
// HOME
//   ↓ klik About
//
// layar ditutup panel
//   ↓
//
// URL berpindah ke /about
//   ↓
//
// panel membuka
//   ↓
//
// ABOUT tampil
//
// Semua TransitionLink di website memakai sistem ini.
// ======================================================


// ======================================================
// FASE ANIMASI
//
// idle
// = tidak ada perpindahan halaman
//
// covering
// = layar sedang ditutup
//
// waiting
// = menunggu halaman tujuan selesai aktif
//
// revealing
// = layar sedang dibuka kembali
// ======================================================

type TransitionPhase =
  | "idle"
  | "covering"
  | "waiting"
  | "revealing";


// ======================================================
// DATA YANG DISEDIAKAN PROVIDER
// ======================================================

type PageTransitionContextType = {
  navigate: (href: string) => void;

  // Bisa digunakan nanti jika ingin mengetahui
  // apakah website sedang dalam page transition.
  transitioning: boolean;
};


// ======================================================
// CONTEXT
//
// LOGIC - JANGAN DIUBAH
// ======================================================

const PageTransitionContext =
  createContext<PageTransitionContextType | null>(null);


// ======================================================
// HOOK
//
// Digunakan oleh TransitionLink.tsx.
//
// LOGIC - JANGAN DIUBAH
// ======================================================

export function usePageTransition() {
  const context = useContext(PageTransitionContext);

  if (!context) {
    throw new Error(
      "usePageTransition harus digunakan di dalam PageTransitionProvider"
    );
  }

  return context;
}


// ======================================================
// HELPER: MEMISAHKAN URL
//
// Contoh:
//
// /projects?filter=video#works
//
// pathname:
// /projects
//
// hash:
// #works
//
// LOGIC - JANGAN DIUBAH
// ======================================================

function parseHref(href: string) {
  const hashIndex = href.indexOf("#");

  const hrefWithoutHash =
    hashIndex >= 0
      ? href.slice(0, hashIndex)
      : href;

  const hash =
    hashIndex >= 0
      ? href.slice(hashIndex)
      : "";

  const queryIndex =
    hrefWithoutHash.indexOf("?");

  const path =
    queryIndex >= 0
      ? hrefWithoutHash.slice(0, queryIndex)
      : hrefWithoutHash;

  return {
    path,
    hash,
  };
}


// ======================================================
// HELPER: SCROLL KE ANCHOR
//
// Digunakan misalnya untuk:
//
// /#portfolio
//
// Setelah Home terbuka,
// browser akan menuju section:
//
// id="portfolio"
//
// LOGIC - JANGAN DIUBAH
// ======================================================

function scrollToHash(hash: string) {
  if (!hash) {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });

    return;
  }

  const id = decodeURIComponent(
    hash.replace("#", "")
  );

  const element =
    document.getElementById(id);

  if (element) {
    element.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  }
}


// ======================================================
// PROVIDER UTAMA
// ======================================================

export default function PageTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();


  // ====================================================
  // STATE ANIMASI
  // ====================================================

  const [phase, setPhase] =
    useState<TransitionPhase>("idle");


  // ====================================================
  // URL TUJUAN
  //
  // Contoh:
  // /about
  // /projects
  // /#portfolio
  // ====================================================

  const [destination, setDestination] =
    useState<string | null>(null);


  // ====================================================
  // NAVIGATE
  //
  // Dipanggil dari TransitionLink.tsx
  //
  // LOGIC - JANGAN DIUBAH
  // ====================================================

  function navigate(href: string) {
    // Jangan menerima klik baru jika animasi
    // perpindahan masih berlangsung.
    if (phase !== "idle") {
      return;
    }

    const {
      path: targetPathRaw,
      hash,
    } = parseHref(href);

    // Jika path kosong, berarti targetnya
    // halaman yang sedang aktif.
    //
    // Contoh:
    // #portfolio
    const targetPath =
      targetPathRaw || pathname;


    // Pengguna yang memilih Reduce Motion tetap mendapat
    // navigasi normal tanpa screen wipe.
    if (reduceMotion) {
      router.push(href);
      return;
    }


    // ==================================================
    // JIKA HANYA PINDAH SECTION PADA PAGE YANG SAMA
    //
    // Contoh:
    // Home → #portfolio
    //
    // Tidak perlu screen wipe.
    // ==================================================

    if (targetPath === pathname) {
      router.push(href, {
        scroll: false,
      });

      if (hash) {
        requestAnimationFrame(() => {
          const id = decodeURIComponent(
            hash.replace("#", "")
          );

          const element =
            document.getElementById(id);

          element?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }

      return;
    }


    // ==================================================
    // PINDAH KE PAGE BERBEDA
    // ==================================================

    setDestination(href);
    setPhase("covering");
  }


  // ====================================================
  // DETEKSI HALAMAN TUJUAN
  //
  // Setelah router berpindah halaman,
  // pathname akan berubah.
  //
  // Kemudian animasi berubah:
  //
  // waiting → revealing
  // ====================================================

  useEffect(() => {
    if (
      phase !== "waiting" ||
      !destination
    ) {
      return;
    }

    const { path } =
      parseHref(destination);

    const targetPath =
      path || pathname;

    if (pathname === targetPath) {
      requestAnimationFrame(() => {
        setPhase("revealing");
      });
    }
  }, [
    pathname,
    phase,
    destination,
  ]);


  // ====================================================
  // KUNCI SCROLL SAAT PAGE TRANSITION
  //
  // Mencegah halaman bergerak ketika screen wipe
  // sedang berlangsung.
  //
  // LOGIC - JANGAN DIUBAH
  // ====================================================

  useEffect(() => {
    if (phase !== "idle") {
      document.body.style.overflow =
        "hidden";
    } else {
      document.body.style.overflow =
        "";
    }

    return () => {
      document.body.style.overflow =
        "";
    };
  }, [phase]);


  // ====================================================
  // STATUS PANEL
  //
  // TRUE:
  // panel menutup seluruh layar.
  //
  // FALSE:
  // panel membuka / tidak terlihat.
  // ====================================================

  const overlayClosed =
    phase === "covering" ||
    phase === "waiting";


  return (
    <MotionConfig reducedMotion="user">
      <PageTransitionContext.Provider
        value={{
          navigate,
          transitioning:
            phase !== "idle",
        }}
      >
      {/* ==================================================
          KONTEN PAGE

          Setiap pathname berubah,
          page baru mendapat animasi masuk ringan.
      ================================================== */}

      <motion.div
        key={pathname}
        initial={{
          opacity: 0,
          y: 18,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          delay: 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>


      {/* ==================================================
          SCREEN WIPE / PANEL TRANSITION

          TAMPILAN - BOLEH DISESUAIKAN

          Yang paling aman untuk diubah:
          - warna background panel
          - duration animasi

          Saat ini memakai off-white:
          bg-[#f2f2ed]
      ================================================== */}

      <motion.div
        initial={{
          scaleY: 0,
        }}
        animate={{
          scaleY:
            overlayClosed ? 1 : 0,
        }}

        // ================================================
        // Saat menutup:
        // panel bergerak dari bawah.
        //
        // Saat membuka:
        // panel bergerak menuju atas.
        // ================================================

        style={{
          transformOrigin:
            phase === "revealing"
              ? "top"
              : "bottom",
        }}

        transition={{
          duration: 0.72,
          ease: [0.76, 0, 0.24, 1],
        }}

        // ================================================
        // SETELAH ANIMASI SELESAI
        // ================================================

        onAnimationComplete={() => {

          // ==============================================
          // LAYAR SUDAH TERTUTUP
          //
          // Baru sekarang kita berpindah URL.
          // ==============================================

          if (
            phase === "covering" &&
            destination
          ) {
            setPhase("waiting");

            router.push(
              destination,
              {
                // Kita atur scroll sendiri agar
                // anchor seperti #portfolio tetap benar.
                scroll: false,
              }
            );
          }


          // ==============================================
          // LAYAR SELESAI DIBUKA
          // ==============================================

          if (
            phase === "revealing"
          ) {
            if (destination) {
              const { hash } =
                parseHref(destination);

              // Setelah page baru tampil,
              // scroll ke anchor jika ada.
              scrollToHash(hash);
            }

            setPhase("idle");
            setDestination(null);
          }
        }}

        className="
          pointer-events-none
          fixed
          inset-0
          z-9999
          bg-[#f2f2ed]
        "
      />
      </PageTransitionContext.Provider>
    </MotionConfig>
  );
}
