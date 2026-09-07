"use client";

// ======================================================
// VISUAL POLISH GLOBAL
//
// LOGIC / EFEK VISUAL
//
// Komponen ini menangani:
//
// 1. Grain / noise halus
// 2. Custom cursor desktop
// 3. Deteksi hover link / button
// 4. Cursor khusus "VIEW" pada project
//
// Tidak ada konten pengguna di file ini.
//
// Jika suatu saat ingin menonaktifkan semua efek,
// cukup hapus <VisualPolish /> dari app/layout.tsx.
// ======================================================

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

import {
  useEffect,
  useState,
} from "react";


// ======================================================
// TIPE CURSOR
// ======================================================

type CursorMode =
  | "default"
  | "interactive"
  | "view";


export default function VisualPolish() {
  // ====================================================
  // ACCESSIBILITY
  //
  // Jika pengguna memilih Reduce Motion pada OS,
  // animasi cursor tidak dipaksakan.
  // ====================================================

  const reduceMotion = useReducedMotion();


  // ====================================================
  // POSISI CURSOR
  // ====================================================

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);


  // ====================================================
  // SPRING CURSOR
  //
  // Membuat cursor mengikuti pointer dengan gerakan
  // sedikit lebih lembut daripada mouse asli.
  // ====================================================

  const cursorX = useSpring(mouseX, {
    stiffness: 700,
    damping: 45,
    mass: 0.15,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 700,
    damping: 45,
    mass: 0.15,
  });


  // ====================================================
  // STATE
  // ====================================================

  const [cursorMode, setCursorMode] =
    useState<CursorMode>("default");

  const [visible, setVisible] =
    useState(false);

  const [desktopPointer, setDesktopPointer] =
    useState(false);


  // ====================================================
  // DETEKSI DEVICE
  //
  // Custom cursor hanya digunakan jika perangkat:
  // - mempunyai pointer presisi
  // - mendukung hover
  //
  // Jadi HP/tablet touch tidak terkena.
  // ====================================================

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    function update() {
      setDesktopPointer(media.matches);
    }

    update();

    media.addEventListener(
      "change",
      update
    );

    return () => {
      media.removeEventListener(
        "change",
        update
      );
    };
  }, []);


  // ====================================================
  // POINTER EVENT
  //
  // LOGIC - JANGAN DIUBAH
  // ====================================================

  useEffect(() => {
    if (
      !desktopPointer ||
      reduceMotion
    ) {
      return;
    }


    // ==================================================
    // GERAKAN POINTER
    // ==================================================

    function handlePointerMove(
      event: PointerEvent
    ) {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      setVisible(true);


      // ================================================
      // Cari elemen tepat di bawah mouse.
      // ================================================

      const target =
        document.elementFromPoint(
          event.clientX,
          event.clientY
        ) as HTMLElement | null;


      if (!target) {
        setCursorMode("default");
        return;
      }


      // ================================================
      // PROJECT / VISUAL
      //
      // Elemen dengan:
      //
      // data-cursor="view"
      //
      // akan membuat cursor menampilkan VIEW.
      // ================================================

      const viewElement =
        target.closest(
          '[data-cursor="view"]'
        );

      if (viewElement) {
        setCursorMode("view");
        return;
      }


      // ================================================
      // LINK / BUTTON BIASA
      // ================================================

      const interactive =
        target.closest(
          "a, button"
        );

      if (interactive) {
        setCursorMode("interactive");
        return;
      }


      setCursorMode("default");
    }


    // ==================================================
    // POINTER KELUAR WINDOW
    // ==================================================

    function handlePointerLeave() {
      setVisible(false);
    }


    document.addEventListener(
      "pointermove",
      handlePointerMove
    );

    document.documentElement.addEventListener(
      "mouseleave",
      handlePointerLeave
    );


    return () => {
      document.removeEventListener(
        "pointermove",
        handlePointerMove
      );

      document.documentElement.removeEventListener(
        "mouseleave",
        handlePointerLeave
      );
    };
  }, [
    desktopPointer,
    reduceMotion,
    mouseX,
    mouseY,
  ]);


  // ====================================================
  // CUSTOM CURSOR TIDAK DIPAKAI PADA TOUCH / REDUCE MOTION
  // ====================================================

  const showCustomCursor =
    desktopPointer &&
    !reduceMotion;


  // ====================================================
  // NATIVE CURSOR FALLBACK
  //
  // Cursor bawaan browser baru disembunyikan setelah
  // custom cursor benar-benar siap digunakan. Dengan ini,
  // pointer tetap terlihat saat JavaScript belum aktif,
  // pada touchscreen, atau ketika Reduce Motion dipilih.
  // ====================================================

  useEffect(() => {
    document.documentElement.classList.toggle(
      "custom-cursor-enabled",
      showCustomCursor
    );

    return () => {
      document.documentElement.classList.remove(
        "custom-cursor-enabled"
      );
    };
  }, [showCustomCursor]);


  return (
    <>
      {/* ==================================================
          GRAIN / NOISE OVERLAY

          TAMPILAN - BOLEH DISESUAIKAN

          opacity-[0.035]
          = sangat halus.

          Jika ingin sedikit lebih terlihat:
          opacity-[0.05]

          Jangan terlalu tinggi karena bisa mengganggu
          thumbnail dan video.
      ================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          fixed
          inset-0
          z-8000
          opacity-[0.035]
          mix-blend-soft-light
        "
        style={{
          backgroundImage: `
            url("data:image/svg+xml,%3Csvg
            viewBox='0 0 180 180'
            xmlns='http://www.w3.org/2000/svg'%3E
            %3Cfilter id='noise'%3E
            %3CfeTurbulence
            type='fractalNoise'
            baseFrequency='.85'
            numOctaves='4'
            stitchTiles='stitch'/%3E
            %3C/filter%3E
            %3Crect
            width='100%25'
            height='100%25'
            filter='url(%23noise)'
            opacity='.8'/%3E
            %3C/svg%3E
          `.replace(/\s+/g, ""),
        }}
      />


      {/* ==================================================
          CUSTOM CURSOR
      ================================================== */}

      {showCustomCursor && (
        <motion.div
          aria-hidden="true"

          style={{
            x: cursorX,
            y: cursorY,
          }}

          animate={{
            opacity:
              visible ? 1 : 0,

            width:
              cursorMode === "view"
                ? 74
                : cursorMode ===
                    "interactive"
                  ? 34
                  : 8,

            height:
              cursorMode === "view"
                ? 74
                : cursorMode ===
                    "interactive"
                  ? 34
                  : 8,
          }}

          transition={{
            width: {
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            },

            height: {
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            },

            opacity: {
              duration: 0.15,
            },
          }}

          className="
            pointer-events-none
            fixed
            left-0
            top-0
            z-10000
            flex
            -translate-x-1/2
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            bg-white
            text-black
            mix-blend-difference
          "
        >
          {/* ==============================================
              CURSOR LABEL

              Hanya muncul pada project.
          ============================================== */}

          {cursorMode === "view" && (
            <motion.span
              initial={{
                opacity: 0,
                scale: 0.8,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              className="
                text-[10px]
                font-semibold
                uppercase
                tracking-[0.12em]
              "
            >
              View
            </motion.span>
          )}
        </motion.div>
      )}
    </>
  );
}
