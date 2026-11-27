"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type RevealTag = "h2" | "p";

function sameLines(current: string[][] | null, next: string[][]) {
  if (!current || current.length !== next.length) return false;

  return current.every(
    (line, index) =>
      line.length === next[index].length &&
      line.every((word, wordIndex) => word === next[index][wordIndex]),
  );
}

export function RevealText({
  as: Tag,
  text,
  id,
  className = "",
}: {
  as: RevealTag;
  text: string;
  id?: string;
  className?: string;
}) {
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const root = useRef<HTMLSpanElement>(null);
  const measure = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[][] | null>(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = measure.current;
    if (!node) return;

    let cancelled = false;

    const group = () => {
      if (cancelled) return;

      const wordNodes = Array.from(
        node.querySelectorAll<HTMLElement>("[data-reveal-word]"),
      );
      if (wordNodes.length === 0) return;

      const next: string[][] = [];
      let top: number | null = null;

      for (const wordNode of wordNodes) {
        const word = wordNode.textContent ?? "";
        if (top === null || Math.abs(wordNode.offsetTop - top) > 1) {
          next.push([word]);
          top = wordNode.offsetTop;
        } else {
          next[next.length - 1].push(word);
        }
      }

      setLines((current) => (sameLines(current, next) ? current : next));
    };

    const ready = () => {
      if (cancelled) return;
      group();
      setFontsReady(true);
    };

    group();

    const fallback = window.setTimeout(ready, 1500);
    if (document.fonts?.ready) {
      document.fonts.ready.then(ready, ready);
    } else {
      ready();
    }

    const observer = new ResizeObserver(() => group());
    if (node.parentElement) observer.observe(node.parentElement);

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, [text]);

  useEffect(() => {
    const node = root.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const active = inView && fontsReady && lines !== null;

  return (
    <Tag id={id} className={className}>
      <span
        ref={root}
        data-reveal={active ? "active" : "pending"}
        className="relative block"
      >
        <span
          ref={measure}
          aria-hidden="true"
          className="invisible absolute inset-x-0 top-0 w-full"
        >
          {words.map((word, index) => (
            <span key={`${index}-${word}`} data-reveal-word>
              {word}
              {index < words.length - 1 ? " " : ""}
            </span>
          ))}
        </span>

        {lines ? (
          <span className="block">
            {lines.map((line, lineIndex) => (
              <span
                key={`${lineIndex}-${line.join(" ")}`}
                className="reveal-line block"
              >
                <span
                  className="reveal-line-inner block whitespace-nowrap"
                  style={{ transitionDelay: `${lineIndex * 55}ms` }}
                >
                  {line.map((word, wordIndex) => (
                    <span key={`${wordIndex}-${word}`}>
                      {word}
                      {wordIndex < line.length - 1 ? " " : ""}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </span>
        ) : (
          <span className="reveal-plain block">{text}</span>
        )}
      </span>
    </Tag>
  );
}
