import type { AboutCopy, StackGroup } from "@/content/types";
import { SectionHeader } from "@/components/section-header";

function StackGroups({ groups }: { groups: StackGroup[] }) {
  return (
    <dl className="mt-4 space-y-4">
      {groups.map((group) => (
        <div key={group.label}>
          <dt className="font-mono text-xs text-muted">{group.label}</dt>
          <dd className="mt-1 max-w-prose font-mono text-sm leading-relaxed text-foreground">
            {group.items.join(" · ")}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function AboutSection({
  copy,
  years,
}: {
  copy: AboutCopy;
  years: number;
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-t border-border py-16 sm:py-24"
    >
      <SectionHeader
        id="about-title"
        label="// about"
        title={copy.title}
        body={copy.bio}
        revealBody
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <h3 id="about-whoami-title" className="sr-only">
            {copy.whoami.title}
          </h3>
          <div
            role="group"
            aria-labelledby="about-whoami-title"
            className="overflow-hidden rounded-lg border border-border bg-surface"
          >
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
              <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
              <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
              <span aria-hidden="true" className="size-2 rounded-full bg-accent/70" />
              <span className="ml-2 font-mono text-[11px] text-muted">
                {copy.whoami.user}
              </span>
            </div>
            <div className="space-y-4 px-4 py-5 font-mono text-[13px] leading-6">
              {copy.whoami.lines.map((line) => (
                <p key={line.command}>
                  <span className="text-accent">$</span>{" "}
                  <span className="text-foreground">{line.command}</span>
                  <br />
                  <span className="text-muted">{line.value}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className="font-mono text-sm text-accent">{copy.statsTitle}</h3>
          <dl className="mt-4 grid flex-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col border-t border-border pt-4">
              <dt className="font-mono text-xs text-muted">
                {copy.stats.years.label}
              </dt>
              <dd className="mt-1 flex flex-1 flex-col">
                <span className="block font-mono text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
                  {years}+
                </span>
                <span className="mt-2 block font-mono text-xs leading-5 text-muted sm:mt-auto sm:pt-6">
                  {copy.stats.years.caption}
                </span>
              </dd>
            </div>

            <div className="flex flex-col border-t border-border pt-4">
              <dt className="font-mono text-xs text-muted">
                {copy.stats.projects.label}
              </dt>
              <dd className="mt-1 flex flex-1 flex-col">
                <span className="block font-mono text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
                  {copy.stats.projects.items.length}
                </span>
                <span className="mt-2 block font-mono text-xs leading-5 text-muted sm:mt-auto sm:pt-6">
                  {copy.stats.projects.items.join(" · ")}
                </span>
              </dd>
            </div>

            <div className="flex flex-col border-t border-border pt-4">
              <dt className="font-mono text-xs text-muted">
                {copy.stats.cmms.label}
              </dt>
              <dd className="mt-1 flex flex-1 flex-col">
                <span className="block font-mono text-3xl font-semibold text-foreground sm:text-4xl lg:text-5xl">
                  {copy.stats.cmms.items.length}
                </span>
                <span className="mt-2 block font-mono text-xs leading-5 text-muted sm:mt-auto sm:pt-6">
                  {copy.stats.cmms.items.join(" · ")}
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-16 grid gap-12 md:grid-cols-2 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h3 className="font-mono text-sm text-accent">
            {copy.stack.professionalTitle}
          </h3>
          <StackGroups groups={copy.stack.groups} />
        </div>

        <div className="md:border-l md:border-border md:pl-8">
          <h3 className="font-mono text-sm text-accent">
            {copy.stack.levelingTitle}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            {copy.stack.levelingNote}
          </p>
          <StackGroups groups={copy.stack.levelingGroups} />
        </div>
      </div>
    </section>
  );
}
