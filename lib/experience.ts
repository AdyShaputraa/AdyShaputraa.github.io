export const CAREER_START_YEAR = 2018;
// JavaScript months are zero-based, so 11 is December.
export const CAREER_START_MONTH = 11;

// The site is statically exported, so this is evaluated at build time. The
// deploy workflow also runs monthly so the number follows the calendar.
export function getExperienceYears(now: Date = new Date()): number {
  const years = now.getUTCFullYear() - CAREER_START_YEAR;
  return Math.max(0, now.getUTCMonth() < CAREER_START_MONTH ? years - 1 : years);
}
