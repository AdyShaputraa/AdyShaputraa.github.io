import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { PageTransition } from "@/components/page-transition";
import "../globals.css";

export default function IdLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Document lang="id">
      <PageTransition>{children}</PageTransition>
    </Document>
  );
}
