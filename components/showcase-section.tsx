import type { Locale, SiteCopy } from "@/content/types";
import { getProjectList } from "@/content";
import { GitHubShowcase } from "@/components/github-showcase";
import {
  FeaturedProjectCard,
  GridProjectCard,
} from "@/components/project-card";
import { SectionHeader } from "@/components/section-header";
import { ShowcaseScroller } from "@/components/showcase-scroller";

export function ShowcaseSection({
  locale,
  copy,
}: {
  locale: Locale;
  copy: SiteCopy;
}) {
  const projects = getProjectList(locale);
  const featured = projects.filter((project) => project.featured);
  const grid = projects.filter((project) => !project.featured);
  const section = copy.home.sections.projects;

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-border py-16 sm:py-24"
    >
      <SectionHeader
        id="projects-title"
        label="// projects"
        title={section.title}
        body={section.body}
      />

      <div className="mt-12">
        <div className="flex items-center justify-between gap-6">
          <p className="font-mono text-xs text-muted">{section.featuredLabel}</p>
          <p
            aria-hidden="true"
            className="hidden font-mono text-xs text-muted lg:block"
          >
            {section.scrollHint}
          </p>
        </div>

        <ShowcaseScroller label={section.featuredLabel}>
          {featured.map((project) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              copy={section}
            />
          ))}
        </ShowcaseScroller>
      </div>

      <div className="mt-12">
        <p className="font-mono text-xs text-muted">{section.gridLabel}</p>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {grid.map((project) => (
            <GridProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              copy={section}
            />
          ))}
        </div>
      </div>

      <GitHubShowcase locale={locale} copy={copy.home.sections.github} />
    </section>
  );
}
