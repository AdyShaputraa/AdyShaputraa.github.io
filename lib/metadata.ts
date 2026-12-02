import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { localePath } from "@/lib/i18n";

export const SITE_URL = "https://adyshaputraa.github.io";
export const SITE_NAME = "Ady Shaputra";
export const JOB_TITLE = "Fullstack Software Engineer";
export const GTM_ID = "GTM-5KM3RHRN";

export const siteIcons: NonNullable<Metadata["icons"]> = {
  icon: [
    { url: "/icon.svg", type: "image/svg+xml" },
    { url: "/favicon.ico", sizes: "any" },
  ],
  apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
};

const ogImage: Record<Locale, string> = {
  id: `${SITE_URL}/og/og-id.png`,
  en: `${SITE_URL}/og/og-en.png`,
};

const ogLocale: Record<Locale, string> = {
  id: "id_ID",
  en: "en_US",
};

const ogImageAlt: Record<Locale, string> = {
  id: "Ady Shaputra, Fullstack Software Engineer. Sistem enterprise: HR, ERP, dan manajemen aset perkeretaapian.",
  en: "Ady Shaputra, Fullstack Software Engineer. Enterprise systems: HR, ERP, and railway asset management.",
};

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  type = "website",
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
}): Metadata {
  const canonical = localePath(locale, path);
  // The layout title template only applies to child segments, so the Open Graph
  // and Twitter titles are composed here to stay consistent on every page.
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const otherLocale = locale === "id" ? "en" : "id";

  return {
    metadataBase: new URL(SITE_URL),
    title: absoluteTitle ? { absolute: fullTitle } : title,
    description,
    alternates: {
      canonical,
      languages: {
        id: localePath("id", path),
        en: localePath("en", path),
        "x-default": localePath("id", path),
      },
    },
    openGraph: {
      type,
      url: canonical,
      siteName: SITE_NAME,
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[otherLocale]],
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage[locale],
          width: 1200,
          height: 630,
          alt: ogImageAlt[locale],
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage[locale]],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
