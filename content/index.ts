import { projects as enProjects } from "@/content/en/projects";
import { site as enSite } from "@/content/en/site";
import { projects as idProjects } from "@/content/id/projects";
import { site as idSite } from "@/content/id/site";
import {
  projectSlugs,
  type Locale,
  type ProjectsCopy,
  type ProjectSummary,
  type SiteCopy,
} from "@/content/types";

export function getSiteCopy(locale: Locale): SiteCopy {
  return locale === "en" ? enSite : idSite;
}

export function getProjectsCopy(locale: Locale): ProjectsCopy {
  return locale === "en" ? enProjects : idProjects;
}

export function isProjectSlug(value: string): value is (typeof projectSlugs)[number] {
  return (projectSlugs as readonly string[]).includes(value);
}

export function getProject(
  locale: Locale,
  slug: string,
): ProjectSummary | null {
  if (!isProjectSlug(slug)) return null;

  const index = projectSlugs.indexOf(slug);

  return {
    slug,
    number: String(index + 1).padStart(2, "0"),
    ...getProjectsCopy(locale)[slug],
  };
}

export function getProjectList(locale: Locale): ProjectSummary[] {
  return projectSlugs
    .map((slug) => getProject(locale, slug))
    .filter((project): project is ProjectSummary => project !== null)
    .sort((a, b) => a.order - b.order);
}
