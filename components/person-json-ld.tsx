import type { Locale } from "@/content/types";
import { JOB_TITLE, SITE_NAME, SITE_URL } from "@/lib/metadata";

const sameAs = [
  "https://github.com/AdyShaputraa",
  "https://www.linkedin.com/in/adyshptr",
];

const knowsAbout = [
  "PHP",
  "CodeIgniter",
  "TypeScript",
  "React",
  "Next.js",
  "Microsoft Dynamics 365 Business Central",
];

export function PersonJsonLd({
  locale,
  description,
}: {
  locale: Locale;
  description: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    jobTitle: JOB_TITLE,
    description,
    image: `${SITE_URL}/og/og-${locale}.png`,
    sameAs,
    knowsAbout,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
