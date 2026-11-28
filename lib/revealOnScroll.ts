import { inView } from "motion";
import { animate } from "motion/mini";
import { MOTION } from "@/config/motion";

/** True for elements that start entirely below the viewport (only these are ever hidden). */
export function isBelowFold(element: Element): boolean {
  return element.getBoundingClientRect().top > window.innerHeight;
}

/**
 * Hides `element` (opacity 0, shifted down) and reveals it once, when it scrolls into view. The inline
 * styles are removed when the animation ends, so the element returns to its normal CSS (card hover
 * lifts keep working). `data-reveal` lets the print stylesheet show everything. Returns a cleanup.
 */
export function revealOnScroll(element: HTMLElement, delayFor: () => number): () => void {
  const hidden = `translateY(${MOTION.distance}px)`;
  element.style.opacity = "0";
  element.style.transform = hidden;
  element.setAttribute("data-reveal", "");

  const restore = () => {
    element.style.removeProperty("opacity");
    element.style.removeProperty("transform");
    element.removeAttribute("data-reveal");
  };

  const stop = inView(
    element,
    () => {
      stop();
      const controls = animate(
        element,
        { opacity: [0, 1], transform: [hidden, "translateY(0px)"] },
        { duration: MOTION.duration.base, delay: delayFor(), ease: MOTION.ease },
      );
      controls.finished.then(restore, restore);
    },
    { margin: "0px 0px -8% 0px" },
  );

  return stop;
}
