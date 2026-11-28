"use client";

import { useEffect, useState } from "react";
import {
  curatedRepos,
  type GithubCopy,
  type Locale,
} from "@/content/types";
import { loadGithubRepos, type GithubRepo } from "@/lib/github";

type Status = "loading" | "ready" | "hidden";

const GITHUB_PROFILE_URL = "https://github.com/AdyShaputraa";

function formatUpdated(pushedAt: string, locale: Locale): string {
  const date = new Date(pushedAt);
  if (Number.isNaN(date.getTime())) return "";

  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    month: "short",
    year: "numeric",
  }).format(date);
}

function RepoMeta({
  repo,
  copy,
  locale,
}: {
  repo: GithubRepo;
  copy: GithubCopy;
  locale: Locale;
}) {
  const updated = formatUpdated(repo.pushedAt, locale);

  return (
    <span className="font-mono text-xs text-muted sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:self-start sm:text-right">
      {repo.language ? (
        <>
          <span className="sr-only">{copy.languageLabel}: </span>
          {repo.language}
        </>
      ) : null}
      {repo.language && updated ? " · " : null}
      {updated ? (
        <>
          <span className="sr-only">{copy.updatedLabel}: </span>
          {updated}
        </>
      ) : null}
    </span>
  );
}

function LoadingRows() {
  return (
    <ul aria-hidden="true" className="border-t border-border">
      {curatedRepos.map((name) => (
        <li key={name} className="border-b border-border">
          <div className="flex min-h-[8rem] flex-col justify-center gap-3 py-4 sm:grid sm:min-h-[5.5rem] sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-rows-[auto_auto] sm:items-start sm:justify-normal sm:gap-x-6 sm:gap-y-2">
            <span className="h-4 w-48 max-w-full rounded-sm bg-border" />
            <span className="h-3 w-4/5 rounded-sm bg-border" />
            <span className="h-3 w-28 rounded-sm bg-border sm:col-start-2 sm:row-span-2 sm:row-start-1" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function GitHubShowcase({
  locale,
  copy,
}: {
  locale: Locale;
  copy: GithubCopy;
}) {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    let active = true;

    loadGithubRepos()
      .then((result) => {
        if (!active) return;
        if (!result || result.length === 0) {
          setStatus("hidden");
          return;
        }
        setRepos(result);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("hidden");
      });

    return () => {
      active = false;
    };
  }, []);

  if (status === "hidden") return null;

  const loading = status === "loading";

  return (
    <section
      id="github-showcase"
      aria-labelledby="github-title"
      className="mt-14 rounded-xl border border-border-control bg-surface/40 p-6 sm:mt-20 sm:p-8"
    >
      <noscript>
        <style>{"#github-showcase{display:none}"}</style>
      </noscript>

      <p className="font-mono text-sm text-accent">{copy.label}</p>

      <h3
        id="github-title"
        className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {copy.title}
      </h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        {copy.body}
      </p>

      <div className="mt-6" aria-busy={loading}>
        {loading ? (
          <>
            <p role="status" className="sr-only">
              {copy.loading}
            </p>
            <LoadingRows />
          </>
        ) : (
          <ul className="border-t border-border">
            {repos.map((repo) => (
              <li key={repo.name} className="border-b border-border">
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group -mx-3 flex min-h-[8rem] flex-col justify-center gap-1.5 rounded-md px-3 py-4 transition-colors hover:bg-background/60 press [--press-scale:0.995] sm:grid sm:min-h-[5.5rem] sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-rows-[auto_auto] sm:items-start sm:justify-normal sm:gap-x-6 sm:gap-y-1"
                >
                  <span className="font-mono text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                    {repo.name}
                  </span>
                  <span className="max-w-lg text-sm leading-relaxed text-muted">
                    {copy.descriptions[repo.name]}
                  </span>
                  <RepoMeta repo={repo} copy={copy} locale={locale} />
                  <span className="sr-only"> ({copy.externalHint})</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <a
        href={GITHUB_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex min-h-11 items-center font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent press [--press-scale:0.98]"
      >
        {copy.viewAll}
        <span className="sr-only"> ({copy.externalHint})</span>
      </a>
    </section>
  );
}
