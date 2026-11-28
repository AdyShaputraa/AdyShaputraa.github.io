import Link from "next/link";
import type { Locale, SiteCopy } from "@/content/types";
import { getProjectList } from "@/content";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { HeroParallax } from "@/components/hero-parallax";
import { HeroTerminalSlot } from "@/components/hero-terminal-slot";
import { PageBackground } from "@/components/page-background";
import { ShowcaseSection } from "@/components/showcase-section";
import { SiteFooter } from "@/components/site-footer";
import { getExperienceYears } from "@/lib/experience";
import { localePath } from "@/lib/i18n";

export function HomeContent({
  copy,
  locale,
}: {
  copy: SiteCopy;
  locale: Locale;
}) {
  const years = getExperienceYears();
  const subheadline = copy.home.hero.subheadline.replace("{n}", String(years));
  const homePath = localePath(locale, "/");
  const terminalProjects = getProjectList(locale).map((project) => ({
    slug: project.slug,
    number: project.number,
    title: project.title,
    year: project.year,
  }));

  return (
    <main
      id="main"
      tabIndex={-1}
      className="relative isolate flex min-h-dvh flex-col overflow-hidden"
    >
      <PageBackground />

      <div className="pointer-events-none absolute inset-x-0 top-44 -z-10 hidden lg:block">
        <div className="page-shell flex justify-end">
          <HeroParallax className="-rotate-3">
            <div
              aria-hidden="true"
              className="rounded border border-border bg-surface/60 px-4 py-3 font-mono text-[11px] leading-5 text-muted"
            >
              <pre>{`const ship = () =>\n  "works on my machine";`}</pre>
            </div>
          </HeroParallax>
        </div>
      </div>

      <div className="page-shell relative flex flex-1 flex-col pb-8 pt-24 sm:pb-12 sm:pt-28">
        <div className="grid flex-1 items-center gap-14 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:py-16">
          <section>
            <h1 className="max-w-3xl text-balance text-hero font-semibold leading-[0.95] tracking-tight">
              {copy.home.hero.headline}
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
              {subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`${homePath}#projects`}
                className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover press"
              >
                {copy.home.hero.ctaProjects}
              </Link>

              <a
                href="/cv.pdf"
                download
                className="inline-flex min-h-11 items-center rounded-lg border border-border-control px-5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent press"
              >
                {copy.home.hero.ctaCv}
              </a>
            </div>
          </section>

          <div className="w-full max-w-md justify-self-start lg:self-end lg:justify-self-end">
            <HeroTerminalSlot
              copy={copy.home.terminal}
              locale={locale}
              projects={terminalProjects}
            />
            <noscript>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                {copy.home.terminal.noscriptHint}
              </p>
            </noscript>
          </div>
        </div>

        <AboutSection copy={copy.about} years={years} />

        <ShowcaseSection locale={locale} copy={copy} />

        <ContactSection copy={copy.home.sections.contact} />

        <SiteFooter copy={copy.footer} />
      </div>
    </main>
  );
}
