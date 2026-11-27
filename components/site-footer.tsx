import type { FooterCopy } from "@/content/types";

export function SiteFooter({ copy }: { copy: FooterCopy }) {
  // Static export, rebuilt on every push and monthly by the deploy workflow.
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border pt-5 font-mono text-xs text-muted">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="flex flex-wrap items-center gap-2">
          <span aria-hidden="true" className="text-accent">
            [ok]
          </span>
          <span>{copy.log}</span>
        </p>
        <p>{copy.copyright.replace("{year}", String(year))}</p>
      </div>
    </footer>
  );
}
