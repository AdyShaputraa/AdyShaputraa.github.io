"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale, NavCopy } from "@/content/types";
import { localePath } from "@/lib/i18n";
import { SITE_NAME } from "@/lib/metadata";
import { MOTION } from "@/lib/motion";
import { useLocaleSwitch } from "@/lib/use-locale-switch";
import { useTheme } from "@/lib/use-theme";

const SECTION_IDS = ["about", "projects", "contact"] as const;

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="size-5"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a7 7 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="size-5"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      className="size-5"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function Navbar({
  locale,
  labels,
}: {
  locale: Locale;
  labels: NavCopy;
}) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { targetLocale, switchLocale } = useLocaleSwitch();
  const reducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const closeSheet = useCallback(() => setOpen(false), []);
  const homePath = localePath(locale, "/");
  const items = [
    { id: "about", label: labels.about },
    { id: "projects", label: labels.projects },
    { id: "contact", label: labels.contact },
  ] as const;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (
        window.scrollY < 80 &&
        !window.location.pathname.includes("/projects/")
      ) {
        setActive(null);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname.includes("/projects/")) {
      setActive("projects");
      return;
    }

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (section): section is HTMLElement => section !== null,
    );

    if (sections.length === 0) {
      setActive(null);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (media.matches) setOpen(false);
    };

    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;

    const panel = sheetRef.current;
    const focusable = panel
      ? Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
      : [];

    focusable[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  const themeAction =
    theme === "dark" ? labels.themeToLight : labels.themeToDark;

  return (
    <>
      <nav
        aria-label={labels.mainLabel}
        className="fixed left-1/2 top-4 z-40 -translate-x-1/2"
      >
        <div
          className={`flex items-center gap-2 rounded-full border transition-[background-color,border-color] duration-[var(--motion-base)] ease-[var(--ease-out-soft)] motion-reduce:transition-none ${
            scrolled
              ? "h-12 border-border-control bg-background/90 px-2 backdrop-blur-md"
              : "h-14 border-border-control bg-surface px-3"
          }`}
        >
          <Link
            href={homePath}
            className="flex min-h-11 items-center whitespace-nowrap rounded-full px-3 font-mono text-sm font-medium text-foreground transition-colors hover:text-accent press [--press-scale:0.95]"
          >
            {SITE_NAME}
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {items.map((item) => (
              <Link
                key={item.id}
                href={`${homePath}#${item.id}`}
                aria-current={active === item.id ? "location" : undefined}
                className={`flex min-h-11 items-center rounded-full px-3 text-sm transition-colors press [--press-scale:0.95] ${
                  active === item.id
                    ? "text-accent"
                    : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <span
              aria-hidden="true"
              className="nav-js-only mx-1 h-5 w-px bg-border"
            />

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeAction}
              title={themeAction}
              className="nav-js-only flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-muted/10 hover:text-foreground press [--press-scale:0.9]"
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            <button
              type="button"
              onClick={switchLocale}
              aria-label={`${labels.switchLanguage}: ${targetLocale.toUpperCase()}`}
              title={labels.switchLanguage}
              className="nav-js-only flex min-h-11 items-center rounded-full px-3 font-mono text-xs text-muted transition-colors hover:bg-muted/10 hover:text-foreground press [--press-scale:0.95]"
            >
              {targetLocale.toUpperCase()}
            </button>

            <a
              href="/cv.pdf"
              download
              title={labels.cvTitle}
              aria-label={labels.cvTitle}
              className="flex min-h-11 items-center rounded-full px-3 font-mono text-xs text-muted transition-colors hover:bg-muted/10 hover:text-foreground press [--press-scale:0.95]"
            >
              {labels.cv}
            </a>
          </div>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="nav-sheet"
            aria-label={labels.openMenu}
            className="nav-js-only flex size-11 items-center justify-center rounded-full text-foreground press [--press-scale:0.9] md:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      <noscript>
        <style>{`.nav-js-only{display:none!important}`}</style>
      </noscript>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: {
                duration: reducedMotion ? 0 : MOTION.fast,
                ease: MOTION.ease,
              },
            }}
            transition={{
              duration: reducedMotion ? 0 : MOTION.base,
              ease: MOTION.ease,
            }}
          >
            <div
              aria-hidden="true"
              onClick={closeSheet}
              className="absolute inset-0 bg-black/50"
            />

            <motion.div
              ref={sheetRef}
              id="nav-sheet"
              role="dialog"
              aria-modal="true"
              aria-labelledby="nav-sheet-title"
              initial={{ y: reducedMotion ? 0 : 32 }}
              animate={{ y: 0 }}
              exit={{
                y: reducedMotion ? 0 : 32,
                transition: {
                  duration: reducedMotion ? 0 : MOTION.fast,
                  ease: MOTION.ease,
                },
              }}
              transition={{
                duration: reducedMotion ? 0 : MOTION.base,
                ease: MOTION.ease,
              }}
              className="absolute inset-x-0 bottom-0 max-h-[85dvh] overflow-y-auto rounded-t-2xl border-t border-border bg-background px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-5"
            >
              <div className="flex items-center justify-between">
                <h2
                  id="nav-sheet-title"
                  className="font-mono text-xs text-muted"
                >
                  {labels.menuTitle}
                </h2>
                <button
                  type="button"
                  onClick={closeSheet}
                  aria-label={labels.closeMenu}
                  className="flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-muted/10 hover:text-foreground press [--press-scale:0.9]"
                >
                  <CloseIcon />
                </button>
              </div>

              <nav aria-label={labels.mainLabel} className="mt-2 flex flex-col gap-2">
                {items.map((item) => (
                  <Link
                    key={item.id}
                    href={`${homePath}#${item.id}`}
                    onClick={closeSheet}
                    aria-current={active === item.id ? "location" : undefined}
                    className={`flex min-h-11 items-center border-b border-border py-3 text-lg transition-colors press [--press-scale:0.98] ${
                      active === item.id
                        ? "text-accent"
                        : "text-foreground hover:text-accent"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-5 space-y-2">
                <div className="flex min-h-11 items-center justify-between gap-4">
                  <span className="text-sm text-muted">{labels.theme}</span>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    aria-label={themeAction}
                    className="flex size-11 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted/10 press [--press-scale:0.9]"
                  >
                    {theme === "dark" ? <SunIcon /> : <MoonIcon />}
                  </button>
                </div>

                <div className="flex min-h-11 items-center justify-between gap-4">
                  <span className="text-sm text-muted">
                    {labels.language}
                  </span>
                  <button
                    type="button"
                    onClick={switchLocale}
                    aria-label={`${labels.switchLanguage}: ${targetLocale.toUpperCase()}`}
                    className="flex min-h-11 items-center rounded-full px-4 font-mono text-sm text-foreground transition-colors hover:bg-muted/10 press [--press-scale:0.95]"
                  >
                    {targetLocale.toUpperCase()}
                  </button>
                </div>

                <div className="flex min-h-11 items-center border-t border-border pt-2">
                  <a
                    href="/cv.pdf"
                    download
                    title={labels.cvTitle}
                    aria-label={labels.cvTitle}
                    className="flex min-h-11 items-center font-mono text-sm text-foreground transition-colors hover:text-accent press [--press-scale:0.95]"
                  >
                    {labels.cv}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
