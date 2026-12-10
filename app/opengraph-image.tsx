// ======================================================
// OPEN GRAPH IMAGE
//
// Digunakan sebagai preview ketika URL website
// dibagikan melalui WhatsApp, Facebook,
// LinkedIn, Telegram, Discord, dll.
//
// Ukuran standar:
// 1200 x 630
//
// TAMPILAN - BOLEH DIEDIT
// ======================================================

import { ImageResponse } from "next/og";

import { siteConfig } from "@/data/site";

export const dynamic = "force-static";


// ======================================================
// KONFIGURASI GAMBAR
// ======================================================

export const alt =
  `${siteConfig.name} — ${siteConfig.role}`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType =
  "image/png";


// ======================================================
// GENERATE OPEN GRAPH IMAGE
// ======================================================

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent:
            "space-between",
          background: "#000000",
          color: "#ffffff",
          padding: "55px 65px",
        }}
      >
        {/* ================================================
            HEADER
        ================================================ */}

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            fontSize: 22,
          }}
        >
          <span
            style={{
              fontWeight: 700,
            }}
          >
            {siteConfig.initial}
          </span>

          <span
            style={{
              color:
                "rgba(255,255,255,0.55)",
            }}
          >
            {siteConfig.year} /{" "}
            {siteConfig.location}
          </span>
        </div>


        {/* ================================================
            JUDUL BESAR
        ================================================ */}

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 145,
            lineHeight: 0.78,
            letterSpacing: "-10px",
            fontWeight: 600,
          }}
        >
          <span>
            PORTO
          </span>

          <span>
            /FOLIO
          </span>
        </div>


        {/* ================================================
            FOOTER
        ================================================ */}

        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "flex-end",
            borderTop:
              "1px solid rgba(255,255,255,0.25)",
            paddingTop: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 5,
            }}
          >
            <span
              style={{
                fontSize: 25,
                fontWeight: 600,
              }}
            >
              {siteConfig.name}
            </span>

            <span
              style={{
                fontSize: 18,
                color:
                  "rgba(255,255,255,0.55)",
              }}
            >
              {siteConfig.role}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
