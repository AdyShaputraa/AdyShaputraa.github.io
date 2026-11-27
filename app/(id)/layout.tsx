import type { ReactNode } from "react";
import { Document } from "@/components/document";
import "../globals.css";

export default function IdLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <Document lang="id">{children}</Document>;
}
