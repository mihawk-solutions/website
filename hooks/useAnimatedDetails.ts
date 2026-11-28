import { animate } from "motion/mini";
import { useRef } from "react";
import type { MouseEvent } from "react";
import { MOTION } from "@/config/motion";
import { canAnimate } from "@/lib/motionSupport";

/** Marks the part of a <details> that grows and shrinks. */
const BODY_SELECTOR = "[data-details-body]";

const TIMING = { duration: MOTION.duration.fast, ease: MOTION.ease };

/**
 * Smooth open/close for a native <details>. It only takes over the click on the <summary> when motion
 * is allowed; with JavaScript off or reduced motion the browser toggles it natively, so the answers stay
 * in the HTML and keyboard/screen-reader behavior is unchanged. `data-state` flips immediately so a
 * toggle icon can start turning before the height finishes. Spread the result on the <details>.
 */
export function useAnimatedDetails() {
  const ref = useRef<HTMLDetailsElement>(null);
  const busy = useRef(false);

  const onToggle = () => {
    const details = ref.current;
    if (details) details.dataset.state = details.open ? "open" : "closed";
  };

  const onClick = async (event: MouseEvent<HTMLElement>) => {
    const details = ref.current;
    const body = details?.querySelector<HTMLElement>(BODY_SELECTOR);
    const onSummary = event.target instanceof Element && event.target.closest("summary") !== null;
    if (!details || !body || !onSummary || !canAnimate()) return;

    event.preventDefault();
    if (busy.current) return;
    busy.current = true;

    const clear = () => {
      body.style.removeProperty("height");
      body.style.removeProperty("opacity");
    };

    try {
      if (details.open) {
        details.dataset.state = "closed";
        const closing = animate(body, { height: [`${body.offsetHeight}px`, "0px"], opacity: [1, 0] }, TIMING);
        body.style.height = "0px";
        body.style.opacity = "0";
        await closing.finished;
        details.open = false;
        clear();
      } else {
        details.open = true;
        details.dataset.state = "open";
        await animate(body, { height: ["0px", `${body.scrollHeight}px`], opacity: [0, 1] }, TIMING).finished;
        clear();
      }
    } finally {
      busy.current = false;
    }
  };

  return { ref, onClick, onToggle };
}
