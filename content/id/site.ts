import type { SiteCopy } from "@/content/types";

export const site = {
  metadata: {
    title: "Ady Shaputra | Fullstack Software Engineer",
    description:
      "Portofolio Ady Shaputra, fullstack software engineer. Situs sedang dibangun bertahap.",
  },
  home: {
    prompt: "ady@portfolio:~$ status",
    stageLabel: "tahap 0 · fondasi",
    eyebrow: "// sedang dibangun",
    headline: "Fondasi sudah jalan. Isi portofolio menyusul.",
    body: "Next.js static export, Tailwind CSS, dan deploy otomatis ke GitHub Pages sudah aktif. Hero, About, Showcase, dan Contact dikerjakan pada tahap berikutnya.",
    progressLink: "Pantau progres di GitHub",
    stage: "Tahap 0 dari 6",
    motto: "works on my machine",
    prototypeLabel: "Prototipe transisi",
    terminal: {
      user: "ady@portfolio: ~",
      whoami: "whoami",
      identity: "ady",
      status: "status",
      statusValue: "tahap 0 · fondasi",
      next: "next",
      nextValue: "hero, about, showcase, contact",
    },
  },
  project: {
    label: "// proyek",
    backHome: "Kembali ke beranda",
    draftNotice:
      "Halaman detail proyek sedang disiapkan. Ringkasan lengkap menyusul pada Tahap 3.",
    yearLabel: "Tahun",
    roleLabel: "Role",
  },
} satisfies SiteCopy;
