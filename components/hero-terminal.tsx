"use client";

import Link from "next/link";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import type { Locale, TerminalCopy } from "@/content/types";
import { getEmailAddress, getMailtoHref } from "@/lib/contact";
import {
  localePath,
  saveLocalePreference,
  switchLocalePath,
} from "@/lib/i18n";
import type { Theme } from "@/lib/theme";
import { useTheme } from "@/lib/use-theme";

const CHIP_COMMANDS = [
  "help",
  "whoami",
  "projects",
  "contact",
  "cv",
  "theme",
  "lang",
  "clear",
] as const;

export interface TerminalProject {
  slug: string;
  number: string;
  title: string;
  year: string;
}

interface TerminalEntry {
  id: number;
  command?: string;
  content?: ReactNode;
  boot?: boolean;
}

function IdentityOutput({ copy }: { copy: TerminalCopy }) {
  return (
    <div className="space-y-0.5">
      <p className="text-foreground">{copy.identity.name}</p>
      <p>{copy.identity.role}</p>
      <p>{copy.identity.note}</p>
    </div>
  );
}

function createInitialEntries(copy: TerminalCopy): TerminalEntry[] {
  return [
    {
      id: 0,
      command: "whoami",
      boot: true,
      content: <IdentityOutput copy={copy} />,
    },
  ];
}

export function HeroTerminal({
  copy,
  locale,
  projects,
}: {
  copy: TerminalCopy;
  locale: Locale;
  projects: TerminalProject[];
}) {
  const { theme, setTheme } = useTheme();
  const [entries, setEntries] = useState<TerminalEntry[]>(() =>
    createInitialEntries(copy),
  );
  const [value, setValue] = useState("");
  const nextId = useRef(1);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const inputId = `${baseId}-input`;

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  const pushEntry = (command: string, content: ReactNode) => {
    setEntries((current) => [
      ...current,
      { id: nextId.current++, command, content },
    ]);
  };

  const downloadCv = () => {
    const link = document.createElement("a");
    link.href = "/cv.pdf";
    link.download = "Ady-Shaputra-CV.pdf";
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const changeTheme = (command: string, argument?: string) => {
    let next: Theme;

    if (!argument) {
      next = theme === "dark" ? "light" : "dark";
    } else if (argument === "dark" || argument === "light") {
      next = argument;
    } else {
      pushEntry(
        command,
        <p className="text-accent">{copy.themeUsage}</p>,
      );
      return;
    }

    setTheme(next);
    pushEntry(
      command,
      <p>{copy.themeApplied.replace("{theme}", copy.themeLabels[next])}</p>,
    );
  };

  const changeLocale = (command: string, argument?: string) => {
    let target: Locale;

    if (!argument) {
      target = locale === "id" ? "en" : "id";
    } else if (argument === "id" || argument === "en") {
      target = argument;
    } else {
      pushEntry(
        command,
        <p className="text-accent">{copy.languageUsage}</p>,
      );
      return;
    }

    if (target === locale) {
      pushEntry(
        command,
        <p>
          {copy.languageApplied.replace(
            "{language}",
            copy.languageLabels[target],
          )}
        </p>,
      );
      return;
    }

    saveLocalePreference(target);
    window.location.assign(
      `${switchLocalePath(window.location.pathname, target)}${window.location.search}${window.location.hash}`,
    );
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const [name, ...args] = trimmed.split(/\s+/);
    const command = name.toLowerCase();
    const argument = args[0]?.toLowerCase();

    switch (command) {
      case "help":
        pushEntry(
          trimmed,
          <div className="space-y-1">
            <p>{copy.helpIntro}</p>
            <dl className="space-y-1.5">
              {copy.helpItems.map((item) => (
                <div key={item.command}>
                  <dt className="text-foreground">{item.command}</dt>
                  <dd className="pl-3">{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>,
        );
        return;

      case "whoami":
        pushEntry(trimmed, <IdentityOutput copy={copy} />);
        return;

      case "projects":
        pushEntry(
          trimmed,
          <div className="space-y-1">
            <p>{copy.projectsIntro}</p>
            <ul className="space-y-1">
              {projects.map((project) => (
                <li
                  key={project.slug}
                  className="flex flex-wrap items-baseline gap-x-2"
                >
                  <span className="text-muted">{project.number}</span>
                  <Link
                    href={localePath(locale, `/projects/${project.slug}`)}
                    className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
                  >
                    {project.title}
                  </Link>
                  <span className="text-muted">{project.year}</span>
                </li>
              ))}
            </ul>
            <p>{copy.projectsHint}</p>
          </div>,
        );
        return;

      case "contact":
        pushEntry(
          trimmed,
          <div className="space-y-1">
            <p>
              {copy.contactIntro}{" "}
              <a
                href={getMailtoHref()}
                className="break-all text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                {getEmailAddress()}
              </a>
            </p>
            <p>
              {copy.contactHint}{" "}
              <a
                href="#contact"
                className="text-foreground underline decoration-border underline-offset-4 hover:text-accent"
              >
                {copy.contactLink}
              </a>
            </p>
          </div>,
        );
        return;

      case "cv":
        downloadCv();
        pushEntry(
          trimmed,
          <div className="space-y-1">
            <p>{copy.cvMessage}</p>
            <a
              href="/cv.pdf"
              download
              className="inline-flex text-foreground underline decoration-border underline-offset-4 hover:text-accent"
            >
              {copy.cvAction}
            </a>
          </div>,
        );
        return;

      case "theme":
        changeTheme(trimmed, argument);
        return;

      case "lang":
        changeLocale(trimmed, argument);
        return;

      case "clear":
        setEntries([]);
        return;

      default:
        pushEntry(
          trimmed,
          <p className="text-accent">
            {copy.unknown.replace("{command}", command)}
          </p>,
        );
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const command = value;
    setValue("");
    runCommand(command);
    inputRef.current?.focus();
  };

  return (
    <aside
      aria-labelledby={titleId}
      className="flex h-[24rem] flex-col overflow-hidden rounded-lg border border-border bg-surface md:h-[23rem]"
    >
      <h2 id={titleId} className="sr-only">
        {copy.label}
      </h2>

      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
        <span aria-hidden="true" className="size-2 rounded-full bg-muted/40" />
        <span aria-hidden="true" className="size-2 rounded-full bg-accent/70" />
        <span className="ml-2 font-mono text-[11px] text-muted">
          {copy.user}
        </span>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-relevant="additions"
        aria-label={copy.outputLabel}
        tabIndex={0}
        className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4 font-mono text-[12px] leading-5 focus:-outline-offset-2 focus:outline-2 focus:outline-accent md:text-[13px]"
      >
        {entries.map((entry) => (
          <div key={entry.id}>
            {entry.command ? (
              <p className="break-words">
                <span className="text-accent">{copy.prompt}</span>{" "}
                <span className={entry.boot ? "terminal-type" : undefined}>
                  {entry.command}
                </span>
              </p>
            ) : null}
            {entry.content ? (
              <div
                className={`mt-1 space-y-1 break-words text-muted ${
                  entry.boot ? "terminal-boot-output" : ""
                }`}
              >
                {entry.content}
              </div>
            ) : null}
          </div>
        ))}

        {entries.length === 0 ? (
          <p className="text-muted">{copy.clearHint}</p>
        ) : null}
      </div>

      <form
        onSubmit={onSubmit}
        className="terminal-interactive hidden items-center gap-2 border-t border-border px-4 py-2.5 focus-within:-outline-offset-2 focus-within:bg-accent/5 focus-within:outline-2 focus-within:outline-accent md:flex"
      >
        <label htmlFor={inputId} className="sr-only">
          {copy.inputLabel}
        </label>
        <span aria-hidden="true" className="font-mono text-[13px] text-accent">
          $
        </span>
        <input
          ref={inputRef}
          id={inputId}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={copy.placeholder}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="send"
          className="min-w-0 flex-1 bg-transparent font-mono text-[13px] text-foreground caret-accent placeholder:text-muted focus-visible:outline-none"
        />
      </form>

      <div className="terminal-interactive border-t border-border px-4 py-3 md:hidden">
        <p className="font-mono text-[10px] text-muted">{copy.chipsLabel}</p>
        <div
          role="group"
          aria-label={copy.chipsLabel}
          className="mt-2 flex flex-wrap gap-2"
        >
          {CHIP_COMMANDS.map((command) => (
            <button
              key={command}
              type="button"
              onClick={() => runCommand(command)}
              className="inline-flex min-h-11 items-center rounded-md border border-border-control px-3 font-mono text-[11px] text-foreground transition-colors hover:border-accent hover:text-accent press [--press-scale:0.95]"
            >
              {command}
            </button>
          ))}
        </div>
      </div>

      <noscript>
        <style>{`.terminal-interactive{display:none!important}`}</style>
        <p className="border-t border-border px-4 py-3 text-[11px] leading-relaxed text-muted">
          {copy.noscriptHint}
        </p>
      </noscript>
    </aside>
  );
}
