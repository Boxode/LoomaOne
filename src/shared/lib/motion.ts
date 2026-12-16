export const COSMIC_EASE = [0.16, 1, 0.3, 1] as const;

export const COSMIC_DURATION = {
  fast: 0.25,
  fluid: 0.75,
  slow: 1.1,
} as const;

export const GSAP_EASE = {
  fluid: "power3.out",
  cinematic: "expo.out",
} as const;

/** Safe client check for prefers-reduced-motion. */
export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
