import type { ExperimentSlug } from "@/content/types";

export const experimentMeta: Record<
  ExperimentSlug,
  { repoUrl: string; image: string }
> = {
  "website-desa": {
    repoUrl: "https://github.com/AdyShaputraa/website-desa",
    image: "/projects/website-desa.webp",
  },
  kantinkita: {
    repoUrl: "https://github.com/AdyShaputraa/kantinkita",
    image: "/projects/kantinkita.webp",
  },
  "disastermap-indonesia": {
    repoUrl: "https://github.com/AdyShaputraa/disastermap-indonesia",
    image: "/projects/disastermap-indonesia.webp",
  },
};
