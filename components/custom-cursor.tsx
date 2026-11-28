"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "link" | "view" | "text";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const TEXT_SELECTOR = "input, textarea, select, [contenteditable='true']";
const LINK_SELECTOR = "a, button, [role='button'], summary";

function detectMode(target: Element | null): CursorMode {
  if (!target) return "default";
  if (target.closest(TEXT_SELECTOR)) return "text";
  if (target.closest('[data-cursor="view"]')) return "view";
  if (target.closest(LINK_SELECTOR)) return "link";
  return "default";
}

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.4 });

  const visibleRef = useRef(false);
  const placedRef = useRef(false);
  const modeRef = useRef<CursorMode>("default");

  useEffect(() => {
    const media = window.matchMedia(FINE_POINTER_QUERY);

    const sync = () => {
      setEnabled(media.matches);
      if (media.matches) {
        document.documentElement.setAttribute("data-custom-cursor", "on");
      } else {
        document.documentElement.removeAttribute("data-custom-cursor");
      }
    };

    sync();
    media.addEventListener("change", sync);

    return () => {
      media.removeEventListener("change", sync);
      document.documentElement.removeAttribute("data-custom-cursor");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const setCursorVisible = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      setVisible(next);
    };

    const setCursorMode = (next: CursorMode) => {
      if (modeRef.current === next) return;
      modeRef.current = next;
      setMode(next);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      if (!placedRef.current) {
        dotX.jump(event.clientX);
        dotY.jump(event.clientY);
        ringX.jump(event.clientX);
        ringY.jump(event.clientY);
        placedRef.current = true;
      }

      x.set(event.clientX);
      y.set(event.clientY);
      setCursorVisible(true);
      setCursorMode(
        detectMode(event.target instanceof Element ? event.target : null),
      );
    };

    const onPointerLeave = () => {
      placedRef.current = false;
      setCursorVisible(false);
      setCursorMode("default");
    };

    const onWindowBlur = () => {
      setCursorVisible(false);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onWindowBlur);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
      window.removeEventListener("blur", onWindowBlur);
      placedRef.current = false;
    };
  }, [dotX, dotY, enabled, ringX, ringY, x, y]);

  if (!enabled) return null;

  const dotFollowX = reducedMotion ? x : dotX;
  const dotFollowY = reducedMotion ? y : dotY;
  const ringFollowX = reducedMotion ? x : ringX;
  const ringFollowY = reducedMotion ? y : ringY;
  const hidden = !visible || mode === "text";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden transition-opacity duration-[var(--motion-fast)] motion-reduce:transition-none ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      <motion.div
        style={{ x: dotFollowX, y: dotFollowY }}
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
      >
        <span
          className={`absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-accent transition-[scale,opacity] duration-[var(--motion-fast)] motion-reduce:transition-none ${
            mode === "link" ? "scale-125" : "scale-100"
          } ${mode === "view" || mode === "text" ? "opacity-0" : "opacity-100"}`}
        />
      </motion.div>

      <motion.div
        style={{ x: ringFollowX, y: ringFollowY }}
        className="pointer-events-none absolute left-0 top-0 will-change-transform"
      >
        <span
          className={`absolute -left-4 -top-4 size-8 rounded-full border transition-[scale,border-color,opacity] duration-[var(--motion-fast)] motion-reduce:transition-none ${
            mode === "link"
              ? "scale-125 border-accent"
              : "scale-100 border-foreground/40"
          } ${
            mode === "view" || mode === "text" ? "opacity-0" : "opacity-100"
          }`}
        />
        <span
          className={`absolute -left-7 -top-7 flex size-14 items-center justify-center rounded-full border border-accent bg-background font-mono text-[9px] text-foreground transition-[scale,opacity] duration-[var(--motion-fast)] motion-reduce:transition-none ${
            mode === "view" ? "scale-100 opacity-100" : "scale-75 opacity-0"
          }`}
        >
          View
        </span>
      </motion.div>
    </div>
  );
}
