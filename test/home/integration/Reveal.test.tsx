import { screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Reveal } from "@/components/motion/Reveal";
import { RevealList } from "@/components/motion/RevealList";
import { installMatchMedia } from "./helpers";
import { render } from "./intl";

const { inView, animate, stop } = vi.hoisted(() => ({ inView: vi.fn(), animate: vi.fn(), stop: vi.fn() }));

vi.mock("motion", () => ({ inView }));
vi.mock("motion/mini", () => ({ animate }));

const rect = (top: number) => vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);

beforeEach(() => {
  inView.mockReset().mockReturnValue(stop);
  animate.mockReset().mockReturnValue({ finished: Promise.resolve() });
  stop.mockReset();
  installMatchMedia(false);
  vi.stubGlobal("IntersectionObserver", class {});
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const List = () => (
  <RevealList>
    <li>One</li>
    <li>Two</li>
    <li>Three</li>
  </RevealList>
);

describe("Reveal", () => {
  it("always renders its content (visible in the markup)", () => {
    render(<Reveal className="box">Hello</Reveal>);

    expect(screen.getByText("Hello")).toBeVisible();
    expect(screen.getByText("Hello")).toHaveClass("box");
  });

  it("hides and observes a block that starts below the fold", () => {
    rect(5000);
    render(<Reveal>Hello</Reveal>);

    expect(screen.getByText("Hello")).toHaveAttribute("data-reveal");
    expect(screen.getByText("Hello").style.opacity).toBe("0");
    expect(inView).toHaveBeenCalledTimes(1);
  });

  it("leaves a block that is already on screen alone", () => {
    rect(100);
    render(<Reveal>Hello</Reveal>);

    expect(screen.getByText("Hello")).not.toHaveAttribute("data-reveal");
    expect(inView).not.toHaveBeenCalled();
  });

  it("stops observing when it unmounts", () => {
    rect(5000);
    const { unmount } = render(<Reveal>Hello</Reveal>);

    unmount();

    expect(stop).toHaveBeenCalled();
  });

  it("does nothing when the visitor prefers reduced motion", () => {
    installMatchMedia(true);
    rect(5000);
    render(<Reveal>Hello</Reveal>);

    expect(screen.getByText("Hello")).not.toHaveAttribute("data-reveal");
    expect(inView).not.toHaveBeenCalled();
  });

  it("does nothing in a browser without IntersectionObserver", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    rect(5000);
    render(<Reveal>Hello</Reveal>);

    expect(screen.getByText("Hello")).not.toHaveAttribute("data-reveal");
    expect(inView).not.toHaveBeenCalled();
  });
});

describe("RevealList", () => {
  it("renders a <ul> by default and an <ol> when ordered", () => {
    const { container, rerender } = render(<List />);
    expect(container.querySelector("ul")).toBeInTheDocument();

    rerender(<RevealList ordered>{[<li key="a">One</li>]}</RevealList>);
    expect(container.querySelector("ol")).toBeInTheDocument();
  });

  it("hides and observes each item of a list that starts below the fold", () => {
    rect(5000);
    render(<List />);

    expect(screen.getAllByRole("listitem").every((item) => item.hasAttribute("data-reveal"))).toBe(true);
    expect(inView).toHaveBeenCalledTimes(3);
  });

  it("leaves every item visible when the list is already on screen or motion is reduced", () => {
    rect(100);
    render(<List />);
    expect(inView).not.toHaveBeenCalled();

    installMatchMedia(true);
    rect(5000);
    render(<List />);
    expect(inView).not.toHaveBeenCalled();
  });
});
