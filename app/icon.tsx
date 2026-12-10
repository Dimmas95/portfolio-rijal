// ======================================================
// FAVICON WEBSITE
//
// Next.js otomatis menggunakan file ini sebagai favicon.
//
// TAMPILAN - BOLEH DIEDIT
//
// Saat ini:
// Background hitam
// Tulisan putih "RF"
//
// Nantinya bisa diganti dengan logo asli.
// ======================================================

import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";


// ======================================================
// UKURAN FAVICON
// ======================================================

export const size = {
  width: 32,
  height: 32,
};

export const contentType =
  "image/png";


// ======================================================
// GENERATE FAVICON
// ======================================================

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          color: "#ffffff",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "-0.5px",
        }}
      >
        {siteConfig.initial}
      </div>
    ),
    {
      ...size,
    }
  );
}
