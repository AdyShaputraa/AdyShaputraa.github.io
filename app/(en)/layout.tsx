import type { ReactNode } from "react";
import { Document } from "@/components/document";
import "../globals.css";

export default function EnLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Document lang="en">{children}</Document>;
}
