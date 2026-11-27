import type { SiteCopy } from "@/content/types";
import { PageBackground } from "@/components/page-background";

const GITHUB_EPIC_URL =
  "https://github.com/AdyShaputraa/AdyShaputraa.github.io/issues/23";

export function PlaceholderHome({ copy }: { copy: SiteCopy }) {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <PageBackground />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-8 sm:px-10 sm:py-12">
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

          <aside className="w-full max-w-md justify-self-start overflow-hidden rounded-lg border border-border bg-surface lg:justify-self-end">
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

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 font-mono text-xs text-muted">
          <span>{copy.home.stage}</span>
          <span>{copy.home.motto}</span>
        </footer>
      </div>
    </main>
  );
}
