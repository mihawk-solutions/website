// @vitest-environment node
import { describe, expect, it } from "vitest";
import { createStagger } from "@/lib/stagger";

/** A scheduler we control: `endFrame()` plays the role of the next animation frame. */
function manualScheduler() {
  const pending: Array<() => void> = [];
  return {
    schedule: (reset: () => void) => pending.push(reset),
    endFrame: () => pending.splice(0).forEach((reset) => reset()),
    scheduled: () => pending.length,
  };
}

describe("createStagger", () => {
  it("delays each element revealed in the same frame a little more than the one before", () => {
    const frame = manualScheduler();
    const nextDelay = createStagger(0.1, 5, frame.schedule);

    const delays = [nextDelay(), nextDelay(), nextDelay()];

    expect(delays[0]).toBe(0);
    expect(delays[1]).toBeCloseTo(0.1);
    expect(delays[2]).toBeCloseTo(0.2);
  });

  it("caps the delay so a long list never waits more than `max` steps", () => {
    const nextDelay = createStagger(0.1, 3, manualScheduler().schedule);

    const delays = Array.from({ length: 6 }, () => nextDelay());

    expect(delays.map((delay) => Number(delay.toFixed(2)))).toEqual([0, 0.1, 0.2, 0.3, 0.3, 0.3]);
  });

  it("starts again from zero in the next frame, so a later row does not inherit a long delay", () => {
    const frame = manualScheduler();
    const nextDelay = createStagger(0.1, 5, frame.schedule);
    nextDelay();
    nextDelay();

    frame.endFrame();

    expect(nextDelay()).toBe(0);
  });

  it("schedules only one reset per frame, however many elements reveal", () => {
    const frame = manualScheduler();
    const nextDelay = createStagger(0.1, 5, frame.schedule);

    nextDelay();
    nextDelay();
    nextDelay();

    expect(frame.scheduled()).toBe(1);
  });
});
