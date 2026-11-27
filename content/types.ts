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

export interface ContactCopy {
  title: string;
  body: string;
  prompt: string;
  emailAction: string;
  copyAction: string;
  copied: string;
  copyFailed: string;
  cvAction: string;
  linksLabel: string;
  externalHint: string;
  noscriptHint: string;
  noscriptAction: string;
}

export interface FooterCopy {
  log: string;
  copyright: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface AboutCopy {
  title: string;
  bio: string;
  statsTitle: string;
  whoami: {
    title: string;
    user: string;
    lines: { command: string; value: string }[];
  };
  stats: {
    years: { label: string; caption: string };
    projects: { label: string; items: string[] };
    cmms: { label: string; items: string[] };
  };
  stack: {
    professionalTitle: string;
    groups: StackGroup[];
    levelingTitle: string;
    levelingNote: string;
    levelingGroups: StackGroup[];
  };
}

export interface NavCopy {
  mainLabel: string;
  about: string;
  projects: string;
  contact: string;
  theme: string;
  language: string;
  cv: string;
  cvTitle: string;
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
  about: AboutCopy;
  home: {
    hero: {
      headline: string;
      subheadline: string;
      ctaProjects: string;
      ctaCv: string;
    };
    prototypeLabel: string;
    sections: {
      projects: SectionCopy;
      contact: ContactCopy;
    };
    terminal: TerminalCopy;
  };
  footer: FooterCopy;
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
