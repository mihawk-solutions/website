/** True when the visitor asked the OS/browser for reduced motion. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Motion is only used when it can be done safely: in a browser that can report the motion preference
 * (jsdom and very old browsers cannot) and the visitor has not asked for reduced motion. Otherwise the
 * page simply stays as it is rendered — fully visible and static.
 */
export function canAnimate(): boolean {
  return typeof window !== "undefined" && typeof window.matchMedia === "function" && !prefersReducedMotion();
}

/** Scroll reveals also need IntersectionObserver. */
export function canRevealOnScroll(): boolean {
  return canAnimate() && typeof IntersectionObserver !== "undefined";
}
