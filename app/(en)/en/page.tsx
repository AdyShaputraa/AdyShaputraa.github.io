import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";
import { getSiteCopy } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

const copy = getSiteCopy("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: copy.metadata.title,
  description: copy.metadata.description,
  absoluteTitle: true,
});

export default function HomePage() {
  return <HomeContent copy={copy} locale="en" />;
}
