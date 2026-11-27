import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";
import { getSiteCopy } from "@/content";
import "../globals.css";

export default function EnLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Document lang="en">
      <Navbar locale="en" labels={getSiteCopy("en").nav} />
      <PageTransition>{children}</PageTransition>
    </Document>
  );
}
