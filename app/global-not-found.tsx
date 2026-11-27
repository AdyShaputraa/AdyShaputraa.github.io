import type { Metadata } from "next";
import { Document } from "@/components/document";
import { NotFoundContent } from "@/components/not-found-content";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 · Works on my machine | Ady Shaputra",
  description:
    "Halaman tidak ditemukan. This page was not found on this machine.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function GlobalNotFound() {
  return (
    <Document lang="id" skipLabel="Lewati ke konten utama">
      <NotFoundContent />
    </Document>
  );
}
