export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

export const projectSlugs = [
  "cmms-railway",
  "cmms-lrt-jakarta",
  "hcis",
  "e-document",
  "dynamics-365-bc",
] as const;
export type ProjectSlug = (typeof projectSlugs)[number];

export interface TerminalCopy {
  user: string;
  whoami: string;
  identity: string;
  status: string;
  statusValue: string;
  next: string;
  nextValue: string;
}

export interface SectionCopy {
  title: string;
  body: string;
}

export interface NavCopy {
  mainLabel: string;
  about: string;
  projects: string;
  contact: string;
  theme: string;
  language: string;
  cvPending: string;
  cvPendingTitle: string;
  themeToLight: string;
  themeToDark: string;
  switchLanguage: string;
  openMenu: string;
  closeMenu: string;
  menuTitle: string;
}

export interface SiteCopy {
  metadata: {
    title: string;
    description: string;
  };
  nav: NavCopy;
  home: {
    hero: {
      headline: string;
      subheadline: string;
      ctaProjects: string;
      ctaCv: string;
      cvNote: string;
    };
    stage: string;
    motto: string;
    prototypeLabel: string;
    sections: {
      about: SectionCopy;
      projects: SectionCopy;
      contact: SectionCopy;
    };
    terminal: TerminalCopy;
  };
  project: {
    label: string;
    backHome: string;
    draftNotice: string;
    yearLabel: string;
    roleLabel: string;
  };
}

export interface ProjectSummary {
  slug: ProjectSlug;
  number: string;
  title: string;
  year: string;
  role: string;
}

export type ProjectCopy = Omit<ProjectSummary, "slug" | "number">;
export type ProjectsCopy = Record<ProjectSlug, ProjectCopy>;
