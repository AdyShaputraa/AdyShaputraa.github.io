import { GoogleTagManager } from "@next/third-parties/google";
import type { ReactNode } from "react";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { CustomCursor } from "@/components/custom-cursor";
import { PressFeedback } from "@/components/press-feedback";
import { ScrollProgress } from "@/components/scroll-progress";
import type { Locale } from "@/content/types";
import { GTM_ID } from "@/lib/metadata";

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
      <GoogleTagManager gtmId={GTM_ID} />
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <a href="#main" className="skip-link press [--press-scale:0.98]">
          {skipLabel}
        </a>
        {children}
        <ScrollProgress />
        <PressFeedback />
        <CustomCursor />
        <noscript>
          <style>{`.reveal-plain,.reveal-line-inner{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
