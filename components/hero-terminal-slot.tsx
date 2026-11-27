"use client";

import dynamic from "next/dynamic";
import type { Locale, TerminalCopy } from "@/content/types";
import type { TerminalProject } from "@/components/hero-terminal";

function TerminalFallback() {
  return (
    <aside
      aria-hidden="true"
      className="flex h-[24rem] flex-col overflow-hidden rounded-lg border border-border bg-surface md:h-[23rem]"
    >
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-2 rounded-full bg-muted/40" />
        <span className="size-2 rounded-full bg-muted/40" />
        <span className="size-2 rounded-full bg-accent/70" />
        <span className="ml-2 font-mono text-[11px] text-muted">
          ady@portfolio: ~
        </span>
      </div>
      <div className="flex-1 px-4 py-4 font-mono text-[12px] md:text-[13px]">
        <p>
          <span className="text-accent">ady@portfolio:~$</span>{" "}
          <span className="intro-caret inline-block h-[1.1em] w-[0.55ch] translate-y-[0.15em] bg-accent" />
        </p>
      </div>
    </aside>
  );
}

const HeroTerminal = dynamic(
  () =>
    import("@/components/hero-terminal").then((module) => module.HeroTerminal),
  {
    ssr: false,
    loading: () => <TerminalFallback />,
  },
);

export function HeroTerminalSlot({
  copy,
  locale,
  projects,
}: {
  copy: TerminalCopy;
  locale: Locale;
  projects: TerminalProject[];
}) {
  return <HeroTerminal copy={copy} locale={locale} projects={projects} />;
}
