import type { SiteCopy } from "@/content/types";

export const site = {
  metadata: {
    title: "Ady Shaputra | Fullstack Software Engineer",
    description:
      "Portfolio of Ady Shaputra, fullstack software engineer. The site is being built in stages.",
  },
  nav: {
    mainLabel: "Main navigation",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    theme: "Theme",
    language: "Language",
    cvPending: "CV soon",
    cvPendingTitle: "The CV file is not ready yet",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    switchLanguage: "Switch language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menuTitle: "Menu",
  },
  home: {
    hero: {
      headline:
        "Specialist in writing code that runs on my laptop, but sulks on everyone else’s.",
      subheadline:
        "Fullstack Software Engineer · {n}+ years building enterprise systems: HR, ERP, and railway asset management.",
      ctaProjects: "View projects",
      ctaCv: "Download CV (Bahasa Indonesia)",
      cvNote: "The CV file is coming soon.",
    },
    stage: "Stage 2 of 6",
    motto: "works on my machine",
    prototypeLabel: "Transition prototype",
    sections: {
      about: {
        title: "About me",
        body: "The About section is being prepared. A short bio, whoami card, and tech stack arrive soon.",
      },
      projects: {
        title: "Selected projects",
        body: "The project showcase is being prepared. The card below opens a project detail to test the page transition.",
      },
      contact: {
        title: "Get in touch",
        body: "The full Contact section is being prepared. For now, reach out on GitHub or LinkedIn.",
      },
    },
    terminal: {
      user: "ady@portfolio: ~",
      whoami: "whoami",
      identity: "ady",
      status: "stack",
      statusValue: "php · typescript · react · next",
      next: "next",
      nextValue: "about, projects, contact",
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
