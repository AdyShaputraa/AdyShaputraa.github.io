import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";

export const SITE_URL = "https://adyshaputraa.github.io";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon.ico", sizes: "any" },
      ],
      apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
    },
    alternates: {
      canonical: localePath(locale, path),
      languages: {
        id: localePath("id", path),
        en: localePath("en", path),
        "x-default": localePath("id", path),
      },
    },
  };
}
