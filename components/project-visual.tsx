"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { ProjectVisual as ProjectVisualKey } from "@/content/types";

const ProjectVisualArt = dynamic(
  () =>
    import("@/components/project-visual-art").then(
      (module) => module.ProjectVisualArt,
    ),
  { ssr: false, loading: () => null },
);

export function ProjectVisual({ visual }: { visual: ProjectVisualKey }) {
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!visible) return;

    // If animations are throttled in a background tab, force the final state.
    const timeout = window.setTimeout(() => setSettled(true), 1500);
    return () => window.clearTimeout(timeout);
  }, [visible]);

  useEffect(() => {
    const node = container.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    // Fallback for embedded or background contexts where the observer never
    // delivers. The visual is below the fold, so this still defers its render.
    const fallback = window.setTimeout(() => setVisible(true), 2000);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          window.clearTimeout(fallback);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={container}
      data-visual={visual}
      data-visual-state={visible ? "ready" : "pending"}
      data-visual-settled={settled ? "true" : "false"}
      className="aspect-[16/9] w-full"
    >
      {visible ? <ProjectVisualArt visual={visual} /> : null}
    </div>
  );
}
