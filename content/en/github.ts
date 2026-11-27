import type { GithubCopy } from "@/content/types";

export const github = {
  label: "// github",
  title: "Public repositories",
  body: "A few repositories I maintain in the open: this portfolio, a village portal, a geographic information system, and a file upload utility. This list is curated, not every repository.",
  viewAll: "View all repositories on GitHub",
  loading: "Loading public repositories",
  languageLabel: "Language",
  updatedLabel: "Updated",
  externalHint: "opens in a new tab",
  descriptions: {
    "AdyShaputraa.github.io":
      "Bilingual portfolio built with Next.js static export and both themes.",
    "website-desa": "Digital village portal for village information and services.",
    "ff-gis": "Flora Fauna Geological Information System.",
    "ci3-fileupload": "File upload with a progress bar using CodeIgniter 3.",
  },
} satisfies GithubCopy;
