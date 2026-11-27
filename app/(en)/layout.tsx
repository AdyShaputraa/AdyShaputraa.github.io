import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BootIntro } from "@/components/boot-intro";
import { Document } from "@/components/document";
import { Navbar } from "@/components/navbar";
import { PageTransition } from "@/components/page-transition";
import { PersonJsonLd } from "@/components/person-json-ld";
import { getSiteCopy } from "@/content";
import { SITE_NAME, SITE_URL, siteIcons } from "@/lib/metadata";
import "../globals.css";

const copy = getSiteCopy("en");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: copy.metadata.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: copy.metadata.description,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  icons: siteIcons,
  manifest: "/site.webmanifest",
};

export default function EnLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <Document lang="en" skipLabel={copy.nav.skipToContent}>
      <PersonJsonLd locale="en" description={copy.metadata.description} />
      <Navbar locale="en" labels={copy.nav} />
      <PageTransition>{children}</PageTransition>
      <BootIntro skipHint={copy.intro.skipHint} />
    </Document>
  );
}
