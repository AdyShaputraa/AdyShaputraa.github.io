import type { Metadata } from "next";
import { PlaceholderHome } from "@/components/placeholder-home";
import { getSiteCopy } from "@/content";
import { buildPageMetadata } from "@/lib/metadata";

const copy = getSiteCopy("en");

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: copy.metadata.title,
  description: copy.metadata.description,
});

export default function HomePage() {
  return <PlaceholderHome copy={copy} locale="en" />;
}
