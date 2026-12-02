import Image from "next/image";
import type { ExperimentsCopy } from "@/content/types";
import { experimentSlugs } from "@/content/types";
import { experimentMeta } from "@/content/experiments";

export function ExperimentShowcase({ copy }: { copy: ExperimentsCopy }) {
  return (
    <section
      id="experiments"
      aria-labelledby="experiments-title"
      className="mt-16 border-t border-border pt-14 sm:mt-20 sm:pt-16"
    >
      <div className="grid gap-5 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <div>
          <p className="font-mono text-sm text-accent">{copy.label}</p>
          <h3
            id="experiments-title"
            className="mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {copy.title}
          </h3>
        </div>

        <p className="max-w-xl self-end text-pretty text-sm leading-relaxed text-muted sm:text-base">
          {copy.body}
        </p>
      </div>

      <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {experimentSlugs.map((slug) => {
          const item = copy.items[slug];
          const meta = experimentMeta[slug];
          const titleId = `experiment-${slug}-title`;

          return (
            <li key={slug} className="h-full">
              <article
                aria-labelledby={titleId}
                className="group relative flex h-full flex-col rounded-lg border border-border-control bg-surface transition-[border-color,translate] duration-[var(--motion-base)] ease-[var(--ease-out-soft)] hover:border-accent focus-within:border-accent motion-safe:hover:-translate-y-1 motion-reduce:transition-none"
              >
                <a
                  href={meta.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col after:absolute after:inset-0 after:content-['']"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg border-b border-border bg-background">
                    <Image
                      src={meta.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-[var(--motion-base)] ease-[var(--ease-out-soft)] motion-safe:group-hover:scale-[1.02] motion-reduce:transition-none"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
                      <span className="text-accent">{item.kind}</span>
                      <span>{item.year}</span>
                    </div>

                    <h4
                      id={titleId}
                      className="mt-3 text-lg font-semibold leading-snug tracking-tight"
                    >
                      {item.title}
                    </h4>

                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.tagline}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {item.techStack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-border px-2 py-1 font-mono text-[11px] leading-4 text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <span className="mt-auto pt-5 font-mono text-xs text-accent underline decoration-border underline-offset-4 transition-colors group-hover:decoration-accent">
                      {copy.repoAction}
                      <span className="sr-only"> ({copy.externalHint})</span>
                    </span>
                  </div>
                </a>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
