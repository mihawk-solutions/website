import type { StaggerScheduler } from "./types";

const nextFrame: StaggerScheduler = (reset) => {
  requestAnimationFrame(reset);
};

/**
 * Staggers elements that reveal in the same frame (e.g. a row of cards scrolling into view together):
 * the first gets no delay, the next `step` seconds, and so on up to `max` steps. The count starts
 * again on the next frame, so a later row begins from zero instead of inheriting a long delay.
 */
export function createStagger(step: number, max: number, schedule: StaggerScheduler = nextFrame) {
  let count = 0;
  let pending = false;

  return function nextDelay(): number {
    const delay = Math.min(count, max) * step;
    count += 1;

    if (!pending) {
      pending = true;
      schedule(() => {
        count = 0;
        pending = false;
      });
    }
    return delay;
  };
}
