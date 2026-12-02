import type { ExperimentsCopy } from "@/content/types";

export const experiments = {
  label: "// experiments",
  title: "Experiments & side projects",
  body: "Three projects outside enterprise work: a course assignment, a campus canteen system, and a disaster data platform. The code and docs are public on GitHub.",
  repoAction: "View repo",
  externalHint: "opens in a new tab",
  items: {
    "website-desa": {
      title: "Portal Desa Digital",
      kind: "Course project",
      year: "2026",
      tagline: "Village information and services portal for residents.",
      summary:
        "An admin dashboard for users, letters, complaints, and village news. Includes authentication, light and dark themes, and demo data.",
      techStack: ["Laravel 13", "Blade", "Tailwind CSS", "Alpine.js", "MySQL"],
      imageAlt:
        "Portal Desa Digital admin dashboard with stat cards, a letter table, and complaints.",
    },
    kantinkita: {
      title: "Kantin Kita",
      kind: "Team project",
      year: "2026",
      tagline: "Campus canteen food ordering with Midtrans payments.",
      summary:
        "Online and walk-in orders, cash payment verification, Midtrans Snap, menu stock, cashier and kitchen queues, and sales reports.",
      techStack: [
        "Laravel 13",
        "Blade",
        "Tailwind CSS",
        "Alpine.js",
        "Midtrans",
      ],
      imageAlt:
        "Kantin Kita catalog page with the menu list and an order cart.",
    },
    "disastermap-indonesia": {
      title: "DisasterMap Indonesia",
      kind: "Open source",
      year: "2026",
      tagline: "Indonesian disaster map with public data and spatial analysis.",
      summary:
        "A MapLibre map with earthquake clusters, hazard filters, BNPB analytics, and radius analysis. Data comes from BMKG, USGS, GDACS, FIRMS, and BNPB.",
      techStack: [
        "Next.js",
        "TypeScript",
        "MapLibre GL",
        "PostGIS",
        "Prisma",
        "Docker",
      ],
      imageAlt:
        "DisasterMap Indonesia national map with earthquake clusters, hazard filters, and the event inspector.",
    },
  },
} satisfies ExperimentsCopy;
