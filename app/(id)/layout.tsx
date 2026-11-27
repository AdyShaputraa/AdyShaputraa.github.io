import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";
import { getSiteCopy } from "@/content";
import "../globals.css";

export default function IdLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Document lang="id">
      <Navbar locale="id" labels={getSiteCopy("id").nav} />
      <PageTransition>{children}</PageTransition>
    </Document>
  );
}
