import type { Locale } from "@/content/types";

export const DEFAULT_LOCALE: Locale = "id";
export const LOCALE_STORAGE_KEY = "locale";

export function getLocaleFromPathname(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "id" ? "en" : "id";
}

export function stripLocale(pathname: string): string {
  const clean = pathname.replace(/\/+$/, "") || "/";

  if (clean === "/en") return "/";
  if (clean.startsWith("/en/")) return clean.slice(3) || "/";
  return clean;
}

// Returns a path with a trailing slash, matching trailingSlash: true.
export function localePath(locale: Locale, path: string): string {
  const clean = path === "/" ? "" : path.replace(/\/+$/, "");
  const prefix = locale === "en" ? "/en" : "";
  return `${prefix}${clean}/`;
}

export function switchLocalePath(pathname: string, target: Locale): string {
  return localePath(target, stripLocale(pathname));
}

export function readLocalePreference(): Locale | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    return stored === "id" || stored === "en" ? stored : null;
  } catch {
    return null;
  }
}

export function saveLocalePreference(locale: Locale): void {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Private mode can block storage. The switch still works for this visit.
  }
}
