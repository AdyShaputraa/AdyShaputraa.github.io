import type { ReactNode } from "react";
import { BootIntro } from "@/components/boot-intro";
import { Document } from "@/components/document";
import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";
import { getSiteCopy } from "@/content";
import "../globals.css";

const copy = getSiteCopy("id");

export default function IdLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Document lang="id">
      <Navbar locale="id" labels={copy.nav} />
      <PageTransition>{children}</PageTransition>
      <BootIntro skipHint={copy.intro.skipHint} />
    </Document>
  );
}
