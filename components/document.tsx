import type { ReactNode } from "react";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { CustomCursor } from "@/components/custom-cursor";
import { ScrollProgress } from "@/components/scroll-progress";
import type { Locale } from "@/content/types";

export function Document({
  lang,
  skipLabel,
  children,
}: {
  lang: Locale;
  skipLabel: string;
  children: ReactNode;
}) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script src="/theme-init.js" />
        <script src="/boot-intro.js" />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <a href="#main" className="skip-link">
          {skipLabel}
        </a>
        {children}
        <ScrollProgress />
        <CustomCursor />
        <noscript>
          <style>{`.reveal-plain,.reveal-line-inner{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
