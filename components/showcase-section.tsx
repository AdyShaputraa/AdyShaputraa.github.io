import Link from "next/link";
import type {
  Locale,
  ProjectSummary,
  ProjectsSectionCopy,
  SiteCopy,
} from "@/content/types";
import { getProjectList } from "@/content";
import { GitHubShowcaseSlot } from "@/components/github-showcase-slot";
import { SharedText } from "@/components/shared-text";
import { ShowcaseScroller } from "@/components/showcase-scroller";
import { localePath } from "@/lib/i18n";

function TechChips({
  items,
  limit,
  className = "",
}: {
  items: string[];
  limit: number;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.slice(0, limit).map((item) => (
        <li
          key={item}
          className="rounded border border-border px-2 py-0.5 font-mono text-[11px] leading-5 text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function FeaturedProjectCard({
  project,
  locale,
  copy,
}: {
  project: ProjectSummary;
  locale: Locale;
  copy: ProjectsSectionCopy;
}) {
  return (
    <article
      data-cursor="view"
      className="group relative flex flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors hover:border-accent focus-within:border-accent sm:p-8 lg:w-[80%] lg:shrink-0 lg:snap-start"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
          <SharedText
            layoutId={`project-number-${project.slug}`}
            className="text-accent"
          >
            {project.number}
          </SharedText>
          <span>
            {project.year} · {project.role}
          </span>
        </div>

        <h3 className="mt-8 max-w-2xl text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
          <Link
            href={localePath(locale, `/projects/${project.slug}`)}
            className="block after:absolute after:inset-0 after:content-['']"
          >
            <SharedText
              layoutId={`project-title-${project.slug}`}
              className="block"
            >
              {project.title}
            </SharedText>
          </Link>
        </h3>

        <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">
          {project.tagline}
        </p>
      </div>

      <div className="mt-10 grid gap-6 border-t border-border pt-5 sm:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="font-mono text-[11px] text-muted">{copy.featuresLabel}</p>
          <ul className="mt-2 space-y-1.5">
            {project.features.map((feature) => (
              <li
                key={feature.title}
                className="text-sm leading-snug text-foreground"
              >
                {feature.title}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] text-muted">{copy.stackLabel}</p>
          <TechChips items={project.techStack} limit={6} className="mt-2" />
        </div>
      </div>

      <div className="mt-6 flex justify-end">
        <span className="font-mono text-xs text-accent underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent group-focus-within:decoration-accent">
          {copy.viewProject}
        </span>
      </div>
    </article>
  );
}

function GridProjectCard({
  project,
  locale,
  copy,
}: {
  project: ProjectSummary;
  locale: Locale;
  copy: ProjectsSectionCopy;
}) {
  return (
    <article
      data-cursor="view"
      className="group relative flex flex-col justify-between rounded-lg border border-border bg-surface p-5 transition-colors hover:border-accent focus-within:border-accent"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-muted">
          <SharedText
            layoutId={`project-number-${project.slug}`}
            className="text-accent"
          >
            {project.number}
          </SharedText>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">
          <Link
            href={localePath(locale, `/projects/${project.slug}`)}
            className="block after:absolute after:inset-0 after:content-['']"
          >
            <SharedText
              layoutId={`project-title-${project.slug}`}
              className="block"
            >
              {project.title}
            </SharedText>
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          {project.tagline}
        </p>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <p className="font-mono text-[11px] text-muted">{project.role}</p>
        <TechChips items={project.techStack} limit={4} className="mt-3" />
        <span className="mt-4 inline-block font-mono text-xs text-accent underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent group-focus-within:decoration-accent">
          {copy.viewProject}
        </span>
      </div>
    </article>
  );
}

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
          <h2
            id="projects-title"
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            {section.title}
          </h2>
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

      <GitHubShowcaseSlot />
    </section>
  );
}
