"use client";

import { useEffect, useRef, useState } from "react";
import type { ContactCopy } from "@/content/types";
import { RevealText } from "@/components/reveal-text";
import {
  EMAIL_DOMAIN,
  EMAIL_USER,
  getEmailAddress,
  getEncodedMailtoHref,
  getMailtoHref,
} from "@/lib/contact";

type CopyState = "idle" | "copied" | "failed";

function legacyCopy(text: string): boolean {
  const previousFocus =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(area);
  previousFocus?.focus();
  return copied;
}

export function ContactSection({ copy }: { copy: ContactCopy }) {
  const [mailto, setMailto] = useState<string | null>(null);
  const [status, setStatus] = useState<CopyState>("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setMailto(getMailtoHref());
  }, []);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const copyEmail = async () => {
    let copied = false;

    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(getEmailAddress());
      copied = true;
    } catch {
      copied = legacyCopy(getEmailAddress());
    }

    setStatus(copied ? "copied" : "failed");

    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2600);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-border py-16 sm:py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
        <div>
          <p className="font-mono text-sm text-accent">// contact</p>
          <RevealText
            as="h2"
            id="contact-title"
            text={copy.title}
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl"
          />
        </div>
        <p className="max-w-sm text-pretty leading-relaxed text-muted lg:pb-1">
          {copy.body}
        </p>
      </div>

      <div className="mt-10 rounded-xl border border-border bg-surface p-6 sm:p-8">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-16">
          <div>
            <p className="font-mono text-xs text-muted">
              <span aria-hidden="true" className="text-accent">
                $
              </span>{" "}
              {copy.prompt}
            </p>

            <p className="mt-4 break-words font-mono text-[clamp(1.125rem,4.5vw,1.875rem)] font-medium leading-tight text-foreground">
              {EMAIL_USER}
              <wbr />
              <span>@</span>
              {EMAIL_DOMAIN}
            </p>

            <noscript>
              <style>{`.contact-interactive{display:none!important}`}</style>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {copy.noscriptHint}
              </p>
              <a
                href={getEncodedMailtoHref()}
                className="mt-3 inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-on-accent press"
              >
                {copy.noscriptAction}
              </a>
            </noscript>
          </div>

          <div className="xl:border-l xl:border-border xl:pl-12">
            <div className="flex flex-wrap items-center gap-3">
              <div className="contact-interactive flex flex-wrap items-center gap-3">
                <a
                  href={mailto ?? getEncodedMailtoHref()}
                  className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-medium text-on-accent transition-colors hover:bg-accent-hover press"
                >
                  {copy.emailAction}
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  className={`inline-flex min-h-11 items-center rounded-lg border px-5 text-sm font-medium transition-colors press ${
                    status === "copied"
                      ? "border-accent text-accent"
                      : "border-border-control text-foreground hover:border-accent hover:text-accent"
                  }`}
                >
                  {copy.copyAction}
                </button>
              </div>

              <a
                href="/cv.pdf"
                download
                className="inline-flex min-h-11 items-center rounded-lg border border-border-control px-5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent press"
              >
                {copy.cvAction}
              </a>
            </div>

            <p
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-5 font-mono text-xs ${
                status === "failed" ? "text-muted" : "text-accent"
              }`}
            >
              {status === "copied" ? (
                <>
                  <span aria-hidden="true">✓</span> {copy.copied}
                </>
              ) : status === "failed" ? (
                copy.copyFailed
              ) : (
                ""
              )}
            </p>

            <div className="mt-8 flex flex-col gap-1 border-t border-border pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2">
              <span className="font-mono text-xs text-muted">
                {copy.linksLabel}
              </span>
              <div className="flex flex-wrap gap-x-8 gap-y-1">
                <a
                  href="https://github.com/AdyShaputraa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent press [--press-scale:0.98]"
                >
                  GitHub
                  <span className="sr-only"> ({copy.externalHint})</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/adyshptr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center font-mono text-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent press [--press-scale:0.98]"
                >
                  LinkedIn
                  <span className="sr-only"> ({copy.externalHint})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
