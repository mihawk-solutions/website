/**
 * Shared motion tokens ("subtle and premium"): short, exact, ease-out, no bounce.
 * The CSS animations in app/styles/motion.css use the same values (--ease-premium, 0.6s hero entrance).
 */
export const MOTION = {
  duration: {
    /** Menus, panels, chips, banners. */
    fast: 0.2,
    /** Scroll reveals. */
    base: 0.5,
  },
  /** cubic-bezier(0.22, 1, 0.36, 1): fast start, soft landing. */
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  /** How far (px) a revealed block travels up. */
  distance: 20,
  /** Gap (s) between items that reveal in the same frame, capped at `maxStagger` steps. */
  stagger: 0.07,
  maxStagger: 5,
} as const;
