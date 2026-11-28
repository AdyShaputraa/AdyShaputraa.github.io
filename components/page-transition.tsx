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
import { MOTION } from "@/lib/motion";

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
  const scrollPositions = useRef(new Map<string, number>());
  const pendingScroll = useRef<{ pathname: string; top: number } | null>(null);
  const [curtainId, setCurtainId] = useState<number | null>(null);
  // During the render that swaps pages, the ref still points at the previous
  // route, so the incoming page can skip its fade when a curtain will cover it.
  const entersWithCurtain =
    !isDetailPath(previousPath.current) && isDetailPath(pathname);
  const isPopNavigation = skipCurtain.current;

  useEffect(() => {
    const rememberScroll = (event: MouseEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("a[href]")
          : null;
      if (!target) return;
      scrollPositions.current.set(window.location.pathname, window.scrollY);
    };

    document.addEventListener("click", rememberScroll, true);
    return () => document.removeEventListener("click", rememberScroll, true);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      // Back/forward already has a position to restore. Skip the curtain and
      // bring the saved scroll offset back with the page.
      skipCurtain.current = true;

      const target = window.location.pathname;
      const top = scrollPositions.current.get(target);
      if (top !== undefined) pendingScroll.current = { pathname: target, top };
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useIsomorphicLayoutEffect(() => {
    if (previousPath.current === pathname) return;

    const fromDetail = isDetailPath(previousPath.current);
    const toDetail = isDetailPath(pathname);
    previousPath.current = pathname;

    const pending = pendingScroll.current;
    if (pending && pending.pathname === pathname) {
      pendingScroll.current = null;
      const restore = () => window.scrollTo(0, pending.top);
      restore();
      requestAnimationFrame(restore);
      // Next scrolls to the top after navigation; restore once more after it.
      window.setTimeout(restore, 150);
    }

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
          initial={{
            opacity:
              (entersWithCurtain && !reducedMotion) || isPopNavigation ? 1 : 0,
          }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: reducedMotion ? MOTION.fast : MOTION.exit,
              ease: MOTION.ease,
            },
          }}
          transition={{
            duration: reducedMotion ? MOTION.fast : MOTION.slow,
            ease: MOTION.ease,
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
          transition={{ duration: MOTION.slower, ease: MOTION.ease }}
          onAnimationComplete={() => {
            setCurtainId((current) => (current === curtainId ? null : current));
          }}
        />
      )}
    </MotionConfig>
  );
}
