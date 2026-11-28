import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale, ProjectSummary, SiteCopy } from "@/content/types";
import { PageBackground } from "@/components/page-background";
import { ProjectVisual } from "@/components/project-visual";
import { SharedText } from "@/components/shared-text";
import { SiteFooter } from "@/components/site-footer";
import { localePath } from "@/lib/i18n";

function DetailSection({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="grid gap-5 md:grid-cols-[10rem_minmax(0,36rem)] md:gap-12"
    >
      <div>
        <p className="font-mono text-sm text-accent">{label}</p>
        <h2
          id={id}
          className="mt-3 text-balance text-2xl font-semibold tracking-tight"
        >
          {title}
        </h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

export function ProjectDetail({
  locale,
  project,
  nextProject,
  copy,
}: {
  locale: Locale;
  project: ProjectSummary;
  nextProject: ProjectSummary | null;
  copy: SiteCopy;
}) {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <PageBackground />

      <div className="page-shell relative flex flex-1 flex-col pb-8 pt-24 sm:pb-12 sm:pt-28">
        <div className="mx-auto w-full max-w-5xl">
          <Link
            href={`${localePath(locale, "/")}#projects`}
            className="inline-flex min-h-11 w-fit items-center font-mono text-sm text-muted transition-colors hover:text-accent press [--press-scale:0.98]"
          >
            {copy.project.backToProjects}
          </Link>
        </div>

        <header className="mx-auto mt-12 w-full max-w-5xl">
          <div className="flex flex-wrap items-center gap-3 font-mono text-sm text-accent">
            <SharedText layoutId={`project-number-${project.slug}`}>
              {project.number}
            </SharedText>
            <p>{copy.project.label}</p>
          </div>

          <h1 className="mt-4 max-w-3xl text-balance text-4xl font-semibold leading-[0.98] tracking-tight sm:text-5xl lg:text-6xl">
            <SharedText
              layoutId={`project-title-${project.slug}`}
              className="block"
            >
              {project.title}
            </SharedText>
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs">
            <span className="rounded border border-border px-3 py-1.5 text-muted">
              <span className="sr-only">{copy.project.yearLabel}: </span>
              {project.year}
            </span>
            <span className="rounded border border-accent/40 px-3 py-1.5 text-accent">
              <span className="sr-only">{copy.project.roleLabel}: </span>
              {project.role}
            </span>
          </div>

          <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
            {project.tagline}
          </p>
        </header>

        <div className="mx-auto mt-16 w-full max-w-5xl space-y-16 sm:mt-20 sm:space-y-24">
          <DetailSection
            id="project-overview-title"
            label="// overview"
            title={copy.project.overviewLabel}
          >
            <div className="space-y-4">
              {project.overview.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </DetailSection>

          <DetailSection
            id="project-role-title"
            label="// role"
            title={copy.project.roleLabel}
          >
            <p className="text-pretty leading-relaxed text-muted">
              {project.roleSummary}
            </p>
          </DetailSection>

          <DetailSection
            id="project-responsibilities-title"
            label="// responsibilities"
            title={copy.project.responsibilitiesLabel}
          >
            <ul className="space-y-3">
              {project.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 leading-relaxed text-muted"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </DetailSection>

          <section aria-labelledby="project-features-title">
            <p className="font-mono text-sm text-accent">// features</p>
            <h2
              id="project-features-title"
              className="mt-3 text-balance text-2xl font-semibold tracking-tight"
            >
              {copy.project.featuresLabel}
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {project.features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="rounded-lg border border-border bg-surface p-5"
                >
                  <p
                    aria-hidden="true"
                    className="font-mono text-[11px] text-accent"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-semibold leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {feature.body}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <DetailSection
            id="project-stack-title"
            label="// stack"
            title={copy.project.stackLabel}
          >
            <ul className="flex flex-wrap gap-2">
              {project.techStack.map((item) => (
                <li
                  key={item}
                  className="rounded border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </DetailSection>

          <section aria-labelledby="project-visual-title">
            <p className="font-mono text-sm text-accent">// visual</p>
            <h2
              id="project-visual-title"
              className="mt-3 text-balance text-2xl font-semibold tracking-tight"
            >
              {copy.project.visualLabel}
            </h2>

            <div className="mt-6 max-w-4xl overflow-hidden rounded-xl border border-border bg-surface p-4 sm:p-6">
              <ProjectVisual visual={project.visual} />
            </div>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
              {copy.project.visualDescriptions[project.visual]}
            </p>
          </section>

          {nextProject ? (
            <Link
              href={localePath(locale, `/projects/${nextProject.slug}`)}
              className="group block rounded-xl border border-border-control bg-surface p-6 transition-colors hover:border-accent focus-visible:border-accent press [--press-scale:0.995] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-muted">
                  {copy.project.nextProjectLabel}
                </p>
                <span className="font-mono text-xs text-accent underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent group-focus-within:decoration-accent">
                  {copy.project.nextProjectCta}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <SharedText
                  layoutId={`project-number-${nextProject.slug}`}
                  className="mt-1 font-mono text-sm text-accent"
                >
                  {nextProject.number}
                </SharedText>
                <div>
                  <h2 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                    <SharedText
                      layoutId={`project-title-${nextProject.slug}`}
                      className="block"
                    >
                      {nextProject.title}
                    </SharedText>
                  </h2>
                  <p className="mt-2 max-w-xl text-pretty leading-relaxed text-muted">
                    {nextProject.tagline}
                  </p>
                </div>
              </div>
            </Link>
          ) : null}
        </div>

        <div className="mx-auto mt-auto w-full max-w-5xl pt-16">
          <SiteFooter copy={copy.footer} />
        </div>
      </div>
    </main>
  );
}
