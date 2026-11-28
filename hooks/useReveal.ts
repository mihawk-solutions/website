import { useCallback } from "react";
import { MOTION } from "@/config/motion";
import { canRevealOnScroll } from "@/lib/motionSupport";
import { isBelowFold, revealOnScroll } from "@/lib/revealOnScroll";
import { createStagger } from "@/lib/stagger";
import type { RevealOptions } from "@/lib/types";

/** One counter for the whole page, so elements entering together stagger across components. */
const nextDelay = createStagger(MOTION.stagger, MOTION.maxStagger);

/**
 * Callback ref that fades an element (or, with `children: true`, each of its children) up as it scrolls
 * into view. It is progressive enhancement: content that is already on screen, and everything when the
 * visitor prefers reduced motion or the browser cannot observe scrolling, is left exactly as rendered.
 */
export function useReveal({ children = false }: RevealOptions = {}) {
  return useCallback(
    (node: HTMLElement | null) => {
      if (!node || !canRevealOnScroll()) return;

      const targets = children ? (Array.from(node.children) as HTMLElement[]) : [node];
      const stops = targets.filter(isBelowFold).map((target) => revealOnScroll(target, nextDelay));
      return () => stops.forEach((stop) => stop());
    },
    [children],
  );
}
