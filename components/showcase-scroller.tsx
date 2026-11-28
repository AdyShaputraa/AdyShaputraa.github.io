"use client";

import { useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5"
    >
      <path d={direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

export function ShowcaseScroller({
  label,
  hint,
  previousLabel,
  nextLabel,
  children,
}: {
  label: string;
  hint: string;
  previousLabel: string;
  nextLabel: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const reducedMotion = useReducedMotion();

  const update = useCallback(() => {
    const node = ref.current;
    if (!node) return;

    setCanPrev(node.scrollLeft > 4);
    setCanNext(node.scrollLeft + node.clientWidth < node.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    update();
    node.addEventListener("scroll", update, { passive: true });

    const observer = new ResizeObserver(update);
    observer.observe(node);

    return () => {
      node.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [update]);

  const scrollByCard = (direction: 1 | -1) => {
    const node = ref.current;
    if (!node) return;

    const card = node.querySelector("article");
    const amount = card
      ? card.getBoundingClientRect().width + 20
      : node.clientWidth * 0.8;

    node.scrollBy({
      left: direction * amount,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const node = ref.current;
    const card = target.closest("article");
    if (!node || !card || !node.contains(card)) return;

    const cardRect = card.getBoundingClientRect();
    const containerRect = node.getBoundingClientRect();
    const fullyVisible =
      cardRect.left >= containerRect.left && cardRect.right <= containerRect.right;

    if (fullyVisible) return;

    card.scrollIntoView({ block: "nearest", inline: "center" });
  };

  const buttonClass =
    "press inline-flex size-11 items-center justify-center rounded-lg border border-border-control text-foreground transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border-control disabled:hover:text-foreground disabled:active:scale-100 [--press-scale:0.94]";

  return (
    <div>
      <div className="flex items-center justify-between gap-6">
        <p className="font-mono text-xs text-muted">{label}</p>

        <div className="flex items-center gap-4">
          <p
            aria-hidden="true"
            className="hidden font-mono text-xs text-muted lg:block xl:hidden"
          >
            {hint}
          </p>
          <div className="hidden items-center gap-2 lg:flex xl:hidden">
            <button
              type="button"
              aria-label={previousLabel}
              disabled={!canPrev}
              onClick={() => scrollByCard(-1)}
              className={buttonClass}
            >
              <Chevron direction="left" />
            </button>
            <button
              type="button"
              aria-label={nextLabel}
              disabled={!canNext}
              onClick={() => scrollByCard(1)}
              className={buttonClass}
            >
              <Chevron direction="right" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={ref}
        role="region"
        aria-label={label}
        onFocus={onFocus}
        className="no-scrollbar mt-4 grid gap-5 lg:-mx-8 lg:flex lg:snap-x lg:snap-mandatory lg:scroll-px-8 lg:overflow-x-auto lg:overscroll-x-contain lg:px-8 lg:py-8 xl:mx-0 xl:grid xl:grid-cols-2 xl:gap-5 xl:overflow-visible xl:p-0 xl:snap-none"
      >
        {children}
      </div>
    </div>
  );
}
