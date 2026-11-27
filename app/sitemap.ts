import type { MetadataRoute } from "next";
import { locales, projectSlugs } from "@/content/types";
import { localePath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/metadata";

// The site is a static export, so the sitemap is rendered once at build time.
export const dynamic = "force-static";

const paths = ["/", ...projectSlugs.map((slug) => `/projects/${slug}`)];

function absoluteUrl(locale: (typeof locales)[number], path: string): string {
  return new URL(localePath(locale, path), SITE_URL).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale): MetadataRoute.Sitemap[number] => ({
      url: absoluteUrl(locale, path),
      changeFrequency: path === "/" ? "monthly" : "yearly",
      priority: path === "/" ? 1 : 0.7,
      alternates: {
        languages: {
          id: absoluteUrl("id", path),
          en: absoluteUrl("en", path),
          "x-default": absoluteUrl("id", path),
        },
      },
    })),
  );
}
