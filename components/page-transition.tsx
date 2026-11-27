"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

function isDetailPath(pathname: string): boolean {
  return (
    pathname.startsWith("/projects/") || pathname.startsWith("/en/projects/")
  );
}

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const previousPath = useRef(pathname);
  const skipCurtain = useRef(false);
  const [curtainId, setCurtainId] = useState<number | null>(null);
  // During the render that swaps pages, the ref still points at the previous
  // route, so the incoming page can skip its fade when a curtain will cover it.
  const entersWithCurtain =
    !isDetailPath(previousPath.current) && isDetailPath(pathname);

  useEffect(() => {
    const onPopState = () => {
      // Back/forward already has a scroll position to restore. Skip the curtain.
      skipCurtain.current = true;
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (previousPath.current === pathname) return;

    const fromDetail = isDetailPath(previousPath.current);
    const toDetail = isDetailPath(pathname);
    previousPath.current = pathname;

    if (skipCurtain.current) {
      skipCurtain.current = false;
      return;
    }

    if (reducedMotion || fromDetail || !toDetail) return;
    setCurtainId((current) => (current ?? 0) + 1);
  }, [pathname, reducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={pathname}
          initial={{ opacity: entersWithCurtain && !reducedMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reducedMotion ? 0.15 : 0.45,
            ease: "easeOut",
          }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      {curtainId !== null && (
        <motion.div
          key={curtainId}
          aria-hidden="true"
          data-transition-curtain
          className="pointer-events-none fixed inset-0 z-50 origin-bottom bg-accent"
          initial={{ scaleY: 1 }}
          animate={{ scaleY: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          onAnimationComplete={() => {
            setCurtainId((current) => (current === curtainId ? null : current));
          }}
        />
      )}
    </MotionConfig>
  );
}
