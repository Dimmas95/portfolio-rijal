"use client";

// ======================================================
// IMPORT
// ======================================================

import Link from "next/link";

import type {
  ComponentProps,
  MouseEvent,
} from "react";

import { usePageTransition } from "@/components/PageTransitionProvider";


// ======================================================
// TRANSITION LINK
//
// LOGIC UTAMA - JANGAN DIUBAH
//
// Gunakan komponen ini sebagai pengganti:
//
// <Link>
//
// jika link tersebut merupakan navigasi internal
// dan ingin mendapatkan animasi perpindahan halaman.
//
// Contoh:
//
// <TransitionLink href="/about">
//   About
// </TransitionLink>
//
// Hasil:
//
// klik
// ↓
// screen wipe
// ↓
// /about
// ↓
// page reveal
// ======================================================


// ======================================================
// PROPS
//
// Mendukung sebagian besar properti next/link,
// tetapi href kita batasi menjadi string supaya
// lebih sederhana untuk project ini.
// ======================================================

type TransitionLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href"
> & {
  href: string;
};


// ======================================================
// KOMPONEN
// ======================================================

export default function TransitionLink({
  href,
  children,
  onClick,
  target,
  ...props
}: TransitionLinkProps) {
  const { navigate } =
    usePageTransition();


  // ====================================================
  // CEK LINK EKSTERNAL
  //
  // Link external TIDAK menggunakan page transition.
  //
  // Contoh:
  // Instagram
  // YouTube
  // Website lain
  // Email
  // Telepon
  // ====================================================

  const isExternal =
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:");


  // ====================================================
  // CLICK HANDLER
  //
  // LOGIC - JANGAN DIUBAH
  // ====================================================

  function handleClick(
    event: MouseEvent<HTMLAnchorElement>
  ) {
    // Jalankan onClick tambahan jika ada.
    //
    // Contoh:
    // mobile menu → setMenuOpen(false)
    onClick?.(event);

    if (event.defaultPrevented) {
      return;
    }


    // ==================================================
    // JANGAN INTERCEPT SPECIAL CLICK
    //
    // Contoh:
    // Ctrl + Click → buka tab baru
    // Cmd + Click
    // Shift + Click
    // Middle mouse
    // ==================================================

    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }


    // ==================================================
    // LINK TARGET BLANK
    //
    // Biarkan browser membukanya secara normal.
    // ==================================================

    if (target === "_blank") {
      return;
    }


    // ==================================================
    // LINK EKSTERNAL
    //
    // Jangan gunakan screen transition.
    // ==================================================

    if (isExternal) {
      return;
    }


    // ==================================================
    // INTERNAL LINK
    //
    // Cegah Next.js berpindah langsung.
    // PageTransitionProvider yang menangani navigasi.
    // ==================================================

    event.preventDefault();

    navigate(href);
  }


  // ====================================================
  // RENDER
  // ====================================================

  return (
    <Link
      href={href}
      target={target}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  );
}