import { useEffect, useId, useRef, useState } from "react";
import type { MouseEvent } from "react";

/** Matches the Tailwind `lg` breakpoint, where the desktop nav replaces the menu button. */
const DESKTOP_QUERY = "(min-width: 1024px)";

/** State and behavior for the accessible mobile menu: Escape and desktop-resize close it. */
export function useMobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const media = window.matchMedia(DESKTOP_QUERY);
    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    media.addEventListener("change", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      media.removeEventListener("change", handleResize);
    };
  }, [isOpen]);

  return {
    isOpen,
    menuId,
    buttonRef,
    toggle: () => setIsOpen((open) => !open),
    /** Closes the menu after any link inside it is clicked (nav anchors and the CTA). */
    handleMenuClick: (event: MouseEvent<HTMLElement>) => {
      if (event.target instanceof Element && event.target.closest("a")) setIsOpen(false);
    },
  };
}
