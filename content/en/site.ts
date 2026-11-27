import type { SiteCopy } from "@/content/types";

export const site = {
  metadata: {
    title: "Ady Shaputra | Fullstack Software Engineer",
    description:
      "Portfolio of Ady Shaputra, fullstack software engineer. The site is being built in stages.",
  },
  home: {
    prompt: "ady@portfolio:~$ status",
    stageLabel: "stage 0 · foundation",
    eyebrow: "// under construction",
    headline: "The foundation is in place. The portfolio content comes next.",
    body: "Next.js static export, Tailwind CSS, and automatic deployment to GitHub Pages are live. Hero, About, Showcase, and Contact arrive in the next stages.",
    progressLink: "Track progress on GitHub",
    stage: "Stage 0 of 6",
    motto: "works on my machine",
    prototypeLabel: "Transition prototype",
    terminal: {
      user: "ady@portfolio: ~",
      whoami: "whoami",
      identity: "ady",
      status: "status",
      statusValue: "stage 0 · foundation",
      next: "next",
      nextValue: "hero, about, showcase, contact",
    },
  },
  project: {
    label: "// project",
    backHome: "Back to home",
    draftNotice:
      "The project detail page is being prepared. The full write-up arrives in Stage 3.",
    yearLabel: "Year",
    roleLabel: "Role",
  },
} satisfies SiteCopy;
