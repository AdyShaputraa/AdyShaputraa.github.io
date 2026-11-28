"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MOTION_MS } from "@/lib/motion";

const SESSION_KEY = "boot-intro";
const PROMPT = "ady@portfolio:~$";
const COMMAND = "whoami";
const NAME = "Ady Shaputra";

const COMMAND_START = 120;
const COMMAND_STEP = 55;
const NAME_GAP = 220;
const NAME_STEP = 45;
const HOLD = 480;
const FADE = MOTION_MS.base;

function removeIntroAttribute() {
  document.documentElement.removeAttribute("data-intro");
}

function markSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "seen");
  } catch {
    // Blocked storage only means the intro repeats on the next page load.
  }
}

export function BootIntro({ skipHint }: { skipHint: string }) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [command, setCommand] = useState("");
  const [name, setName] = useState("");
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  }, []);

  const dismiss = useCallback(
    (immediate: boolean) => {
      clearTimers();
      markSeen();

      if (immediate) {
        removeIntroAttribute();
        setVisible(false);
        return;
      }

      setLeaving(true);
      timers.current.push(
        window.setTimeout(() => {
          removeIntroAttribute();
          setVisible(false);
        }, FADE),
      );
    },
    [clearTimers],
  );

  useEffect(() => {
    if (!visible) return;

    if (document.documentElement.getAttribute("data-intro") !== "play") {
      setVisible(false);
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      removeIntroAttribute();
      setVisible(false);
      return;
    }

    markSeen();

    const schedule = (
      text: string,
      start: number,
      step: number,
      update: (value: string) => void,
    ) => {
      for (let index = 1; index <= text.length; index += 1) {
        timers.current.push(
          window.setTimeout(
            () => update(text.slice(0, index)),
            start + index * step,
          ),
        );
      }
      return start + text.length * step;
    };

    const commandEnd = schedule(
      COMMAND,
      COMMAND_START,
      COMMAND_STEP,
      setCommand,
    );
    const nameStart = commandEnd + NAME_GAP;
    const nameEnd = schedule(NAME, nameStart, NAME_STEP, setName);

    timers.current.push(
      window.setTimeout(() => dismiss(false), nameEnd + HOLD),
    );

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      dismiss(true);
    };

    window.addEventListener("keydown", onKeyDown, true);

    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      clearTimers();
    };
  }, [clearTimers, dismiss, visible]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => dismiss(true)}
      className={`boot-intro fixed inset-0 z-[80] items-center justify-center bg-background px-6 transition-opacity duration-[var(--motion-base)] ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xl">
        <p className="font-mono text-sm text-foreground sm:text-base">
          <span className="text-accent">{PROMPT}</span>{" "}
          <span>{command}</span>
          {!name && (
            <span
              aria-hidden="true"
              className="intro-caret ml-1 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.15em] bg-accent"
            />
          )}
        </p>

        <p className="mt-4 min-h-9 font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
          {name}
          {name && (
            <span
              aria-hidden="true"
              className="intro-caret ml-1 inline-block h-[1.05em] w-[0.55ch] translate-y-[0.12em] bg-accent"
            />
          )}
        </p>

        <p className="mt-16 font-mono text-[11px] text-muted">{skipHint}</p>
      </div>
    </div>
  );
}
