"use client";

import { useRef, type FocusEvent, type ReactNode } from "react";

export function ShowcaseScroller({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onFocus = (event: FocusEvent<HTMLDivElement>) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const container = ref.current;
    const card = target.closest("article");
    if (!container || !card || !container.contains(card)) return;

    const cardRect = card.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const fullyVisible =
      cardRect.left >= containerRect.left && cardRect.right <= containerRect.right;

    if (fullyVisible) return;

    card.scrollIntoView({ block: "nearest", inline: "center" });
  };

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      onFocus={onFocus}
      className="no-scrollbar mt-4 grid gap-5 lg:-mx-8 lg:flex lg:snap-x lg:snap-mandatory lg:scroll-px-8 lg:overflow-x-auto lg:overscroll-x-contain lg:px-8 lg:py-8"
    >
      {children}
    </div>
  );
}
