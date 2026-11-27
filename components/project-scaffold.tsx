import Link from "next/link";
import type { Locale, ProjectSummary, SiteCopy } from "@/content/types";
import { PageBackground } from "@/components/page-background";
import { SharedText } from "@/components/shared-text";
import { localePath } from "@/lib/i18n";

export function ProjectScaffold({
  locale,
  project,
  copy,
}: {
  locale: Locale;
  project: ProjectSummary;
  copy: SiteCopy;
}) {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <PageBackground />

      <div className="relative mx-auto flex w-full max-w-4xl flex-1 flex-col px-6 pb-8 pt-24 sm:px-10 sm:pb-12 sm:pt-28">
        <Link
          href={localePath(locale, "/")}
          className="inline-flex min-h-11 w-fit items-center font-mono text-sm text-muted transition-colors hover:text-accent"
        >
          {copy.project.backHome}
        </Link>

        <article className="flex flex-1 flex-col justify-center py-12">
          <div className="flex items-center gap-3 font-mono text-sm text-accent">
            <SharedText layoutId={`project-number-${project.slug}`}>
              {project.number}
            </SharedText>
            <p>{copy.project.label}</p>
          </div>
          <h1 className="mt-4 max-w-3xl text-balance text-hero font-semibold leading-[0.95] tracking-tight">
            <SharedText
              layoutId={`project-title-${project.slug}`}
              className="block"
            >
              {project.title}
            </SharedText>
          </h1>

          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 font-mono text-sm">
            <div>
              <dt className="text-muted">{copy.project.yearLabel}</dt>
              <dd className="mt-1 text-foreground">{project.year}</dd>
            </div>
            <div>
              <dt className="text-muted">{copy.project.roleLabel}</dt>
              <dd className="mt-1 text-foreground">{project.role}</dd>
            </div>
          </dl>

          <p className="mt-10 max-w-xl text-pretty leading-relaxed text-muted">
            {copy.project.draftNotice}
          </p>
        </article>

        <footer className="border-t border-border pt-5 font-mono text-xs text-muted">
          {copy.home.motto}
        </footer>
      </div>
    </main>
  );
}
