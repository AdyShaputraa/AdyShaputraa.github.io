"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

type NavigatorWithHints = Navigator & {
  deviceMemory?: number;
  connection?: { saveData?: boolean };
};

function isLowPowerDevice(): boolean {
  const nav = navigator as NavigatorWithHints;

  return (
    (typeof nav.hardwareConcurrency === "number" &&
      nav.hardwareConcurrency > 0 &&
      nav.hardwareConcurrency <= 4) ||
    (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) ||
    nav.connection?.saveData === true
  );
}

export function HeroParallax({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reducedMotion || isLowPowerDevice()) {
      node.style.transform = "none";
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      const offset = Math.min(32, Math.max(0, window.scrollY * 0.1));

      node.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const request = () => {
      if (document.hidden) return;
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (frame !== 0) {
          window.cancelAnimationFrame(frame);
          frame = 0;
        }
        return;
      }

      request();
    };

    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      document.removeEventListener("visibilitychange", onVisibility);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
