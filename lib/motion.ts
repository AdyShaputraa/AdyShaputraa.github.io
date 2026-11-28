// Shared motion tokens. Mirror the --motion-* and --ease-out-soft variables
// in app/globals.css so CSS and Motion use the same timings.
export const MOTION_MS = {
  fast: 150,
  base: 250,
  exit: 300,
  slow: 450,
  slower: 650,
} as const;

export const MOTION_EASE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const MOTION = {
  fast: MOTION_MS.fast / 1000,
  base: MOTION_MS.base / 1000,
  exit: MOTION_MS.exit / 1000,
  slow: MOTION_MS.slow / 1000,
  slower: MOTION_MS.slower / 1000,
  ease: MOTION_EASE,
} as const;
