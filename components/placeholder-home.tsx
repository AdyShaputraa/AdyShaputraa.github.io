import Link from "next/link";
import type { Locale, SiteCopy } from "@/content/types";
import { getProject } from "@/content";
import { PageBackground } from "@/components/page-background";
import { SharedText } from "@/components/shared-text";
import { localePath } from "@/lib/i18n";

const GITHUB_EPIC_URL =
  "https://github.com/AdyShaputraa/AdyShaputraa.github.io/issues/23";

export function PlaceholderHome({
  copy,
  locale,
}: {
  copy: SiteCopy;
  locale: Locale;
}) {
  const featured = getProject(locale, "cmms-railway");

  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <PageBackground />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-8 pt-24 sm:px-10 sm:pb-12 sm:pt-28">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-muted">
          <span>{copy.home.prompt}</span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {copy.home.stageLabel}
          </span>
        </div>

        <div className="grid flex-1 items-center gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <section>
            <p className="font-mono text-sm text-accent">{copy.home.eyebrow}</p>
            <h1 className="mt-4 max-w-2xl text-balance text-hero font-semibold leading-[0.95] tracking-tight">
              {copy.home.headline}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {copy.home.body}
            </p>
            <a
              href={GITHUB_EPIC_URL}
              className="mt-8 inline-flex min-h-11 items-center border-b border-accent/50 font-mono text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {copy.home.progressLink}
            </a>
          </section>

          <div className="w-full max-w-md justify-self-start lg:justify-self-end">
            <aside className="overflow-hidden rounded-lg border border-border bg-surface">
              <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
                <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
                <span aria-hidden="true" className="size-2 rounded-full bg-accent/70" />
                <span className="ml-2 font-mono text-[11px] text-muted">
                  {copy.home.terminal.user}
                </span>
              </div>
              <div className="space-y-4 px-4 py-5 font-mono text-[13px] leading-6">
                <p>
                  <span className="text-accent">$</span>{" "}
                  <span className="text-foreground">{copy.home.terminal.whoami}</span>
                  <br />
                  <span className="text-muted">{copy.home.terminal.identity}</span>
                </p>
                <p>
                  <span className="text-accent">$</span>{" "}
                  <span className="text-foreground">{copy.home.terminal.status}</span>
                  <br />
                  <span className="text-muted">{copy.home.terminal.statusValue}</span>
                </p>
                <p>
                  <span className="text-accent">$</span>{" "}
                  <span className="text-foreground">{copy.home.terminal.next}</span>
                  <br />
                  <span className="text-muted">{copy.home.terminal.nextValue}</span>
                </p>
              </div>
            </aside>
          </div>
        </div>

        <section
          id="about"
          className="flex min-h-[70vh] scroll-mt-24 flex-col justify-center border-t border-border py-16 sm:py-24"
        >
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div>
              <p className="font-mono text-sm text-accent">// about</p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {copy.home.sections.about.title}
              </h2>
            </div>
            <p className="max-w-xl self-end text-pretty leading-relaxed text-muted">
              {copy.home.sections.about.body}
            </p>
          </div>
        </section>

        <section
          id="projects"
          className="flex min-h-[70vh] scroll-mt-24 flex-col justify-center border-t border-border py-16 sm:py-24"
        >
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div>
              <p className="font-mono text-sm text-accent">// projects</p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {copy.home.sections.projects.title}
              </h2>
            </div>
            <p className="max-w-xl self-end text-pretty leading-relaxed text-muted">
              {copy.home.sections.projects.body}
            </p>
          </div>

          {featured ? (
            <div className="mt-10 max-w-2xl">
              <p className="font-mono text-[11px] text-muted">
                {copy.home.prototypeLabel}
              </p>
              <Link
                href={localePath(locale, `/projects/${featured.slug}`)}
                className="group mt-2 flex min-h-11 items-center gap-5 rounded-lg border border-border bg-surface px-5 py-4 transition-colors hover:border-accent"
              >
                <SharedText
                  layoutId={`project-number-${featured.slug}`}
                  className="font-mono text-sm text-accent"
                >
                  {featured.number}
                </SharedText>
                <span className="min-w-0">
                  <SharedText
                    layoutId={`project-title-${featured.slug}`}
                    className="block text-base font-medium leading-snug text-foreground"
                  >
                    {featured.title}
                  </SharedText>
                  <span className="mt-1 block font-mono text-xs text-muted">
                    {featured.year} · {featured.role}
                  </span>
                </span>
              </Link>
            </div>
          ) : null}
        </section>

        <section
          id="contact"
          className="flex min-h-[70vh] scroll-mt-24 flex-col justify-center border-t border-border py-16 sm:py-24"
        >
          <div className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div>
              <p className="font-mono text-sm text-accent">// contact</p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {copy.home.sections.contact.title}
              </h2>
            </div>
            <div>
              <p className="max-w-xl text-pretty leading-relaxed text-muted">
                {copy.home.sections.contact.body}
              </p>
              <div className="mt-5 flex flex-wrap gap-x-6">
                <a
                  href="https://github.com/AdyShaputraa"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/adyshptr"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 font-mono text-xs text-muted">
          <span>{copy.home.stage}</span>
          <span>{copy.home.motto}</span>
        </footer>
      </div>
    </main>
  );
}
