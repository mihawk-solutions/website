import type { MouseEvent } from "react";
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useMobileMenu } from "@/features/home/hooks/useMobileMenu";

const mediaListeners: Array<(event: MediaQueryListEvent) => void> = [];

beforeEach(() => {
  mediaListeners.length = 0;
  vi.stubGlobal(
    "matchMedia",
    vi.fn().mockReturnValue({
      matches: false,
      addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) =>
        mediaListeners.push(listener),
      removeEventListener: vi.fn(),
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const clickOn = (element: Element) => ({ target: element }) as unknown as MouseEvent<HTMLElement>;
const pressEscape = () => document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));

describe("useMobileMenu", () => {
  it("starts closed and toggles", () => {
    const { result } = renderHook(() => useMobileMenu());
    expect(result.current.isOpen).toBe(false);

    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
  });

  it("closes on Escape and returns focus to the menu button", () => {
    const { result } = renderHook(() => useMobileMenu());
    const button = document.createElement("button");
    document.body.append(button);
    Object.assign(result.current.buttonRef, { current: button });

    act(() => result.current.toggle());
    act(() => pressEscape());

    expect(result.current.isOpen).toBe(false);
    expect(document.activeElement).toBe(button);
    button.remove();
  });

  it("ignores other keys", () => {
    const { result } = renderHook(() => useMobileMenu());
    act(() => result.current.toggle());
    act(() => {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "a" }));
    });
    expect(result.current.isOpen).toBe(true);
  });

  it("closes when a link inside the menu is clicked, but not for other clicks", () => {
    const { result } = renderHook(() => useMobileMenu());
    const link = document.createElement("a");
    const label = document.createElement("span");
    link.append(label);

    act(() => result.current.toggle());
    act(() => result.current.handleMenuClick(clickOn(document.createElement("div"))));
    expect(result.current.isOpen).toBe(true);

    act(() => result.current.handleMenuClick(clickOn(label)));
    expect(result.current.isOpen).toBe(false);
  });

  it("closes when the viewport grows to the desktop breakpoint", () => {
    const { result } = renderHook(() => useMobileMenu());
    act(() => result.current.toggle());

    act(() => mediaListeners.forEach((listener) => listener({ matches: true } as MediaQueryListEvent)));

    expect(result.current.isOpen).toBe(false);
  });

  it("exposes a stable id for aria-controls", () => {
    const { result, rerender } = renderHook(() => useMobileMenu());
    const first = result.current.menuId;
    rerender();
    expect(result.current.menuId).toBe(first);
    expect(first).not.toBe("");
  });
});
