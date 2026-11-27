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

export interface SiteCopy {
  metadata: {
    title: string;
    description: string;
  };
  home: {
    prompt: string;
    stageLabel: string;
    eyebrow: string;
    headline: string;
    body: string;
    progressLink: string;
    stage: string;
    motto: string;
    prototypeLabel: string;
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
