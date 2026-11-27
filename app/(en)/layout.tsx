import type { ReactNode } from "react";
import { Document } from "@/components/document";
import { PageTransition } from "@/components/page-transition";
import "../globals.css";

export default function EnLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Document lang="en">
      <PageTransition>{children}</PageTransition>
    </Document>
  );
}
