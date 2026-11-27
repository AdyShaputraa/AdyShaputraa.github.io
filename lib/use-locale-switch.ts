"use client";

import { useCallback } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/content/types";
import {
  alternateLocale,
  getLocaleFromPathname,
  saveLocalePreference,
  switchLocalePath,
} from "@/lib/i18n";

export function useLocaleSwitch(): {
  locale: Locale;
  targetLocale: Locale;
  href: string;
  switchLocale: () => void;
} {
  const pathname = usePathname();
  const locale = getLocaleFromPathname(pathname);
  const targetLocale = alternateLocale(locale);
  const href = switchLocalePath(pathname, targetLocale);

  const switchLocale = useCallback(() => {
    saveLocalePreference(targetLocale);

    const { pathname: currentPath, search, hash } = window.location;
    window.location.assign(
      `${switchLocalePath(currentPath, targetLocale)}${search}${hash}`,
    );
  }, [targetLocale]);

  return { locale, targetLocale, href, switchLocale };
}
