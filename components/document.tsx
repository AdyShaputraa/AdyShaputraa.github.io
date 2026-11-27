import type { ReactNode } from "react";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { CustomCursor } from "@/components/custom-cursor";
import type { Locale } from "@/content/types";

export function Document({
  lang,
  children,
}: {
  lang: Locale;
  children: ReactNode;
}) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script src="/theme-init.js" />
        <script src="/boot-intro.js" />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
