// ======================================================
// CONTACT PAGE
//
// PAGE WRAPPER + SEO
//
// KONTEN:
// data/contact.ts
// ======================================================

import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import ContactContent from "@/components/ContactContent";

import { contactContent } from "@/data/contact";


// ======================================================
// SEO
// ======================================================

export const metadata: Metadata = {
  title:
    contactContent.seo.title,

  description:
    contactContent.seo.description,

  alternates: {
    canonical: "/contact",
  },
};


// ======================================================
// PAGE
// ======================================================

export default function ContactPage() {
  return (
    <main lang="en" className="site-shell min-h-screen text-white">
      <Navbar />

      <ContactContent />
    </main>
  );
}
