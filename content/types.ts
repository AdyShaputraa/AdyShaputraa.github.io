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

export interface ProjectsSectionCopy extends SectionCopy {
  featuredLabel: string;
  gridLabel: string;
  featuresLabel: string;
  stackLabel: string;
  viewProject: string;
  scrollHint: string;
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

export interface IntroCopy {
  skipHint: string;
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
  intro: IntroCopy;
  about: AboutCopy;
  home: {
    hero: {
      headline: string;
      subheadline: string;
      ctaProjects: string;
      ctaCv: string;
    };
    sections: {
      projects: ProjectsSectionCopy;
      contact: ContactCopy;
    };
    terminal: TerminalCopy;
  };
  footer: FooterCopy;
  project: {
    label: string;
    backToProjects: string;
    yearLabel: string;
    roleLabel: string;
    overviewLabel: string;
    responsibilitiesLabel: string;
    featuresLabel: string;
    stackLabel: string;
    visualLabel: string;
    visualDescriptions: Record<ProjectVisual, string>;
    nextProjectLabel: string;
    nextProjectCta: string;
  };
}

export const projectVisuals = [
  "work-order-graph",
  "component-tree",
  "module-grid",
  "document-flow",
  "module-tiles",
] as const;
export type ProjectVisual = (typeof projectVisuals)[number];

export interface ProjectFeature {
  title: string;
  body: string;
}

export interface ProjectCopy {
  title: string;
  year: string;
  role: string;
  featured: boolean;
  order: number;
  tagline: string;
  overview: string[];
  roleSummary: string;
  responsibilities: string[];
  features: ProjectFeature[];
  techStack: string[];
  visual: ProjectVisual;
  nextProject: ProjectSlug;
}

export interface ProjectSummary extends ProjectCopy {
  slug: ProjectSlug;
  number: string;
}

export type ProjectsCopy = Record<ProjectSlug, ProjectCopy>;
