"use client";

import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type {
  Locale,
  ProjectSummary,
  ProjectsSectionCopy,
} from "@/content/types";
import { ProjectVisual } from "@/components/project-visual";
import { SharedText } from "@/components/shared-text";
import { localePath } from "@/lib/i18n";

const MAX_TILT = 3;

function useCardInteraction() {
  const cardRef = useRef<HTMLElement>(null);
  const [finePointer, setFinePointer] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [centered, setCentered] = useState(false);
  const reducedMotion = useReducedMotion();

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, {
    stiffness: 260,
    damping: 24,
    mass: 0.5,
  });
  const rotateY = useSpring(tiltY, {
    stiffness: 260,
    damping: 24,
    mass: 0.5,
  });

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setFinePointer(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (finePointer) return;

    const node = cardRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setCentered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setCentered(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [finePointer]);

  useEffect(() => {
    if (finePointer && !reducedMotion && (hovered || focused)) return;
    tiltX.set(0);
    tiltY.set(0);
  }, [finePointer, focused, hovered, reducedMotion, tiltX, tiltY]);

  const active = hovered || focused || (!finePointer && centered);
  const lifted = active && (finePointer || focused);

  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (!finePointer || reducedMotion) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
    const offsetY = (event.clientY - rect.top) / rect.height - 0.5;

    tiltX.set(offsetY * -MAX_TILT);
    tiltY.set(offsetX * MAX_TILT);
  };

  const onPointerEnter = () => {
    if (finePointer) setHovered(true);
  };

  const onPointerLeave = () => {
    setHovered(false);
    tiltX.set(0);
    tiltY.set(0);
  };

  const onFocus = () => setFocused(true);

  const onBlur = (event: FocusEvent<HTMLElement>) => {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setFocused(false);
  };

  return {
    active,
    cardRef,
    lifted,
    onBlur,
    onFocus,
    onPointerEnter,
    onPointerLeave,
    onPointerMove,
    reducedMotion,
    rotateX,
    rotateY,
    tiltX,
    tiltY,
  };
}

function ProjectPreview({
  project,
  copy,
  active,
}: {
  project: ProjectSummary;
  copy: ProjectsSectionCopy;
  active: boolean;
}) {
  return (
    <div
      className={`absolute bottom-2 left-2 w-3/4 max-w-[16rem] overflow-hidden rounded border border-border bg-background p-2.5 transition-[opacity,translate] delay-75 duration-[var(--motion-base)] group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:delay-0 sm:p-3 ${
        active ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      }`}
    >
      <p className="font-mono text-xs text-muted">{copy.featuresLabel}</p>
      <p className="mt-0.5 text-xs leading-snug text-foreground">
        {project.features.map((feature) => feature.title).join(" · ")}
      </p>

      <p className="mt-1.5 font-mono text-xs text-muted">
        {copy.stackLabel}
      </p>
      <ul className="mt-0.5 flex flex-wrap gap-1">
        {project.techStack.slice(0, 3).map((item) => (
          <li
            key={item}
            className="rounded border border-border px-1.5 py-0.5 font-mono text-xs leading-4 text-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectMedia({
  project,
  copy,
  active,
  variant,
}: {
  project: ProjectSummary;
  copy: ProjectsSectionCopy;
  active: boolean;
  variant: "featured" | "grid";
}) {
  return (
    <div
      className={`pointer-events-none relative overflow-hidden rounded-md border border-border bg-background ${
        variant === "featured"
          ? "aspect-[4/3] sm:aspect-[16/9]"
          : "aspect-[4/3]"
      }`}
    >
      <div className="absolute inset-0">
        <ProjectVisual visual={project.visual} />
      </div>

      <div
        aria-hidden="true"
        className="project-card-curtain absolute inset-0 bg-surface bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]"
      >
        <span className="absolute left-3 top-2.5 font-mono text-[10px] text-accent">
          // {project.number}
        </span>
      </div>

      <ProjectPreview project={project} copy={copy} active={active} />
    </div>
  );
}

export function FeaturedProjectCard({
  project,
  locale,
  copy,
}: {
  project: ProjectSummary;
  locale: Locale;
  copy: ProjectsSectionCopy;
}) {
  const card = useCardInteraction();

  return (
    <motion.article
      ref={card.cardRef}
      data-cursor="view"
      data-active={card.active ? "true" : "false"}
      style={{
        rotateX: card.reducedMotion ? card.tiltX : card.rotateX,
        rotateY: card.reducedMotion ? card.tiltY : card.rotateY,
        transformPerspective: 1000,
      }}
      onPointerEnter={card.onPointerEnter}
      onPointerLeave={card.onPointerLeave}
      onPointerMove={card.onPointerMove}
      onFocus={card.onFocus}
      onBlur={card.onBlur}
      className={`project-card group relative flex flex-col justify-between rounded-xl border border-border-control bg-surface p-6 transition-[translate] duration-[var(--motion-base)] ease-[var(--ease-out-soft)] motion-reduce:translate-y-0 motion-reduce:transition-none motion-safe:focus-within:-translate-y-1 press [--press-scale:0.995] sm:p-8 lg:w-[80%] lg:max-w-5xl lg:shrink-0 lg:snap-start xl:w-auto xl:max-w-none ${
        card.lifted ? "-translate-y-1" : "translate-y-0"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] border border-accent transition-opacity duration-[var(--motion-base)] group-focus-within:opacity-100 ${
          card.active ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
            <SharedText
              layoutId={`project-number-${project.slug}`}
              className="text-accent"
            >
              {project.number}
            </SharedText>
            <span>{project.year}</span>
          </div>

          <h3 className="mt-8 max-w-2xl text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl lg:text-4xl">
            <Link
              href={localePath(locale, `/projects/${project.slug}`)}
              className="block after:absolute after:inset-0 after:content-['']"
            >
              <SharedText
                layoutId={`project-title-${project.slug}`}
                className="block"
              >
                {project.title}
              </SharedText>
            </Link>
          </h3>

          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted">
            {project.tagline}
          </p>
        </div>

        <ProjectMedia
          project={project}
          copy={copy}
          active={card.active}
          variant="featured"
        />
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-5">
        <span className="font-mono text-xs text-muted">{project.role}</span>
        <span className="font-mono text-xs text-accent underline decoration-border underline-offset-4">
          {copy.viewProject}
        </span>
      </div>
    </motion.article>
  );
}

export function GridProjectCard({
  project,
  locale,
  copy,
}: {
  project: ProjectSummary;
  locale: Locale;
  copy: ProjectsSectionCopy;
}) {
  const card = useCardInteraction();

  return (
    <motion.article
      ref={card.cardRef}
      data-cursor="view"
      data-active={card.active ? "true" : "false"}
      style={{
        rotateX: card.reducedMotion ? card.tiltX : card.rotateX,
        rotateY: card.reducedMotion ? card.tiltY : card.rotateY,
        transformPerspective: 1000,
      }}
      onPointerEnter={card.onPointerEnter}
      onPointerLeave={card.onPointerLeave}
      onPointerMove={card.onPointerMove}
      onFocus={card.onFocus}
      onBlur={card.onBlur}
      className={`project-card group relative flex flex-col rounded-lg border border-border-control bg-surface p-5 transition-[translate] duration-[var(--motion-base)] ease-[var(--ease-out-soft)] motion-reduce:translate-y-0 motion-reduce:transition-none motion-safe:focus-within:-translate-y-1 press [--press-scale:0.995] ${
        card.lifted ? "-translate-y-1" : "translate-y-0"
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-[inherit] border border-accent transition-opacity duration-[var(--motion-base)] group-focus-within:opacity-100 ${
          card.active ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted">
        <SharedText
          layoutId={`project-number-${project.slug}`}
          className="text-accent"
        >
          {project.number}
        </SharedText>
        <span>{project.year}</span>
      </div>

      <div className="mt-4">
        <ProjectMedia
          project={project}
          copy={copy}
          active={card.active}
          variant="grid"
        />
      </div>

      <h3 className="mt-4 text-lg font-semibold leading-snug tracking-tight">
        <Link
          href={localePath(locale, `/projects/${project.slug}`)}
          className="block after:absolute after:inset-0 after:content-['']"
        >
          <SharedText
            layoutId={`project-title-${project.slug}`}
            className="block"
          >
            {project.title}
          </SharedText>
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.tagline}
      </p>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4">
        <span className="font-mono text-xs text-muted">{project.role}</span>
        <span className="font-mono text-xs text-accent underline decoration-border underline-offset-4">
          {copy.viewProject}
        </span>
      </div>
    </motion.article>
  );
}
