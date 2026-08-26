"use client";

// ======================================================
// PARALLAX COMPONENT
//
// LOGIC / EFEK VISUAL
//
// Digunakan untuk membuat elemen bergerak sedikit
// ketika pengguna scroll.
//
// Cara memakai:
//
// <Parallax>
//   <Image ... />
// </Parallax>
//
// atau:
//
// <Parallax amount={35}>
//   <div>...</div>
// </Parallax>
//
// amount:
// menentukan seberapa jauh gerakannya.
//
// Default:
// 25px
//
// Jangan gunakan terlalu besar.
// ======================================================

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import {
  ReactNode,
  useRef,
} from "react";


type ParallaxProps = {
  children: ReactNode;

  // ================================================
  // Besar gerakan vertikal.
  //
  // Disarankan:
  // 15 - 40
  // ================================================
  amount?: number;

  className?: string;
};


export default function Parallax({
  children,
  amount = 25,
  className = "",
}: ParallaxProps) {
  const ref =
    useRef<HTMLDivElement>(null);

  const reduceMotion =
    useReducedMotion();


  // ====================================================
  // MEMBACA POSISI ELEMENT TERHADAP VIEWPORT
  // ====================================================

  const { scrollYProgress } =
    useScroll({
      target: ref,

      offset: [
        "start end",
        "end start",
      ],
    });


  // ====================================================
  // GERAKAN PARALLAX
  //
  // Saat element masuk viewport:
  // -amount
  //
  // Saat meninggalkan viewport:
  // +amount
  // ====================================================

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [-amount, amount]
  );


  return (
    <motion.div
      ref={ref}

      style={{
        y:
          reduceMotion
            ? 0
            : y,
      }}

      className={className}
    >
      {children}
    </motion.div>
  );
}