import { afterEach, describe, expect, it, vi } from "vitest";
import { canAnimate, canRevealOnScroll, prefersReducedMotion } from "@/lib/motionSupport";

const stubMotionPreference = (reduce: boolean) =>
  vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: reduce }));

afterEach(() => vi.unstubAllGlobals());

describe("motion support", () => {
  it("reads the reduced-motion preference", () => {
    stubMotionPreference(true);
    expect(prefersReducedMotion()).toBe(true);

    stubMotionPreference(false);
    expect(prefersReducedMotion()).toBe(false);
  });

  it("allows animation only when the browser can report the preference and the visitor has not opted out", () => {
    stubMotionPreference(false);
    expect(canAnimate()).toBe(true);

    stubMotionPreference(true);
    expect(canAnimate()).toBe(false);
  });

  it("leaves the page static in an environment without matchMedia (e.g. jsdom, very old browsers)", () => {
    expect(typeof window.matchMedia).toBe("undefined");
    expect(canAnimate()).toBe(false);
    expect(canRevealOnScroll()).toBe(false);
  });

  it("also needs IntersectionObserver for scroll reveals", () => {
    stubMotionPreference(false);
    expect(canRevealOnScroll()).toBe(false);

    vi.stubGlobal("IntersectionObserver", class {});
    expect(canRevealOnScroll()).toBe(true);

    stubMotionPreference(true);
    expect(canRevealOnScroll()).toBe(false);
  });
});
