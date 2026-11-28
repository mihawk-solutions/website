import { beforeEach, describe, expect, it, vi } from "vitest";

const { inView, animate, stop } = vi.hoisted(() => ({ inView: vi.fn(), animate: vi.fn(), stop: vi.fn() }));

vi.mock("motion", () => ({ inView }));
vi.mock("motion/mini", () => ({ animate }));

const { isBelowFold, revealOnScroll } = await import("@/lib/revealOnScroll");

let onStart: () => void = () => {};

beforeEach(() => {
  inView.mockReset().mockImplementation((_element: Element, callback: () => void) => {
    onStart = callback;
    return stop;
  });
  animate.mockReset().mockReturnValue({ finished: Promise.resolve() });
  stop.mockReset();
});

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("isBelowFold", () => {
  it("is true only for elements that start below the viewport", () => {
    const at = (top: number) => ({ getBoundingClientRect: () => ({ top }) }) as Element;

    expect(isBelowFold(at(window.innerHeight + 1))).toBe(true);
    expect(isBelowFold(at(window.innerHeight))).toBe(false);
    expect(isBelowFold(at(0))).toBe(false);
  });
});

describe("revealOnScroll", () => {
  it("hides the element (and marks it for print) until it scrolls into view", () => {
    const element = document.createElement("div");

    revealOnScroll(element, () => 0);

    expect(element.style.opacity).toBe("0");
    expect(element.style.transform).toBe("translateY(20px)");
    expect(element).toHaveAttribute("data-reveal");
    expect(inView).toHaveBeenCalledTimes(1);
    expect(inView.mock.calls[0][0]).toBe(element);
  });

  it("fades the element up once, with the staggered delay, then stops observing", () => {
    const element = document.createElement("div");
    revealOnScroll(element, () => 0.14);

    onStart();

    expect(stop).toHaveBeenCalledTimes(1);
    expect(animate).toHaveBeenCalledTimes(1);
    const [target, keyframes, options] = animate.mock.calls[0];
    expect(target).toBe(element);
    expect(keyframes).toEqual({ opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] });
    expect(options.delay).toBe(0.14);
    expect(options.duration).toBe(0.5);
  });

  it("gives the element back to its normal CSS once the animation ends (hover effects keep working)", async () => {
    const element = document.createElement("div");
    revealOnScroll(element, () => 0);

    onStart();
    await flush();

    expect(element.style.opacity).toBe("");
    expect(element.style.transform).toBe("");
    expect(element).not.toHaveAttribute("data-reveal");
  });

  it("also restores the element if the animation is interrupted", async () => {
    animate.mockReturnValue({ finished: Promise.reject(new Error("cancelled")) });
    const element = document.createElement("div");
    revealOnScroll(element, () => 0);

    onStart();
    await flush();

    expect(element.style.opacity).toBe("");
    expect(element).not.toHaveAttribute("data-reveal");
  });

  it("returns the cleanup that stops observing", () => {
    const cleanup = revealOnScroll(document.createElement("div"), () => 0);

    cleanup();

    expect(stop).toHaveBeenCalled();
  });
});
