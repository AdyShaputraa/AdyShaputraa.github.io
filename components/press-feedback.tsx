"use client";

import { useEffect } from "react";

// Marks the pressed element on pointerdown so touch gets the same feedback as
// :active, which mobile browsers delay or skip. CSS in globals.css reads it.
export function PressFeedback() {
  useEffect(() => {
    let pressed: HTMLElement | null = null;

    const clear = () => {
      if (!pressed) return;
      delete pressed.dataset.pressed;
      pressed = null;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(".press")
          : null;
      if (!target) return;

      clear();
      pressed = target;
      target.dataset.pressed = "true";
    };

    const onPointerOut = (event: PointerEvent) => {
      if (!pressed) return;
      const next = event.relatedTarget;
      if (!(next instanceof Node) || !pressed.contains(next)) clear();
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("pointerup", clear, { passive: true });
    document.addEventListener("pointercancel", clear, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("touchend", clear, { passive: true });
    document.addEventListener("touchcancel", clear, { passive: true });
    document.addEventListener("visibilitychange", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("scroll", clear, { passive: true });

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", clear);
      document.removeEventListener("pointercancel", clear);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("touchend", clear);
      document.removeEventListener("touchcancel", clear);
      document.removeEventListener("visibilitychange", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("scroll", clear);
      clear();
    };
  }, []);

  return null;
}
