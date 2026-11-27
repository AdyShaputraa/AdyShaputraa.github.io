import type { Locale, SiteCopy } from "@/content/types";
import { getProjectList } from "@/content";
import { GitHubShowcase } from "@/components/github-showcase";
import {
  FeaturedProjectCard,
  GridProjectCard,
} from "@/components/project-card";
import { RevealText } from "@/components/reveal-text";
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
      className="scroll-mt-24 border-t border-border py-16 sm:py-24"
    >
      <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <div>
          <p className="font-mono text-sm text-accent">// projects</p>
          <RevealText
            as="h2"
            id="projects-title"
            text={section.title}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>
        <p className="max-w-xl self-end text-pretty leading-relaxed text-muted">
          {section.body}
        </p>
      </div>

      <div className="mt-12">
        <div className="flex items-center justify-between gap-6">
          <p className="font-mono text-xs text-muted">{section.featuredLabel}</p>
          <p
            aria-hidden="true"
            className="hidden font-mono text-[11px] text-muted lg:block"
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
