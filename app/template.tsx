"use client";

import { motion } from "motion/react";

export default function Template({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Transition Overlay */}
      <motion.div
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="pointer-events-none fixed inset-0 z-9999 origin-top bg-white"
      />

      {/* Page Content */}
      <motion.div
        initial={{
          opacity: 0,
          y: 24,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          delay: 0.12,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </>
  );
}