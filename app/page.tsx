export default function Home() {
  return (
    <main className="relative isolate flex min-h-dvh flex-col overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-40 -z-10 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 py-8 sm:px-10 sm:py-12">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-muted">
          <span>ady@portfolio:~$ status</span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            tahap 0 · fondasi
          </span>
        </div>

        <div className="grid flex-1 items-center gap-14 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-20">
          <section>
            <p className="font-mono text-sm text-accent">// sedang dibangun</p>
            <h1 className="mt-4 max-w-2xl text-balance text-hero font-semibold leading-[0.95] tracking-tight">
              Fondasi sudah jalan. Isi portofolio menyusul.
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              Next.js static export, Tailwind CSS, dan deploy otomatis ke GitHub
              Pages sudah aktif. Hero, About, Showcase, dan Contact dikerjakan
              pada tahap berikutnya.
            </p>
            <a
              href="https://github.com/AdyShaputraa/AdyShaputraa.github.io/issues/23"
              className="mt-8 inline-flex min-h-11 items-center border-b border-accent/50 font-mono text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Pantau progres di GitHub
            </a>
          </section>

          <aside className="w-full max-w-md justify-self-start overflow-hidden rounded-lg border border-border bg-surface lg:justify-self-end">
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
              <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
              <span aria-hidden="true" className="size-2 rounded-full bg-accent/70" />
              <span className="ml-2 font-mono text-[11px] text-muted">
                ady@portfolio: ~
              </span>
            </div>
            <div className="space-y-4 px-4 py-5 font-mono text-[13px] leading-6">
              <p>
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">whoami</span>
                <br />
                <span className="text-muted">ady</span>
              </p>
              <p>
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">status</span>
                <br />
                <span className="text-muted">tahap 0 · fondasi</span>
              </p>
              <p>
                <span className="text-accent">$</span>{" "}
                <span className="text-foreground">next</span>
                <br />
                <span className="text-muted">hero, about, showcase, contact</span>
              </p>
            </div>
          </aside>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 font-mono text-xs text-muted">
          <span>Tahap 0 dari 6</span>
          <span>works on my machine</span>
        </footer>
      </div>
    </main>
  );
}
