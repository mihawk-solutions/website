import { useEffect, useId, useRef, useState } from "react";
import type { FocusEvent } from "react";
import type { ContactProjectType } from "@/Types";

/**
 * Open/close behavior for the project-type multi-select panel: it closes on Escape (focus returns
 * to the trigger), on a click outside, and when keyboard focus leaves the control.
 * Removing a chip hands focus back to the trigger so it is not lost when the chip disappears.
 */
export function useMultiSelect(onToggle: (type: ContactProjectType) => void) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return {
    isOpen,
    panelId,
    containerRef,
    triggerRef,
    toggle: () => setIsOpen((open) => !open),
    /**
     * Closes when keyboard focus moves to another element outside the control. A null relatedTarget
     * (e.g. Safari does not focus buttons on click) is ignored: outside clicks are handled above.
     */
    handleBlur: (event: FocusEvent<HTMLElement>) => {
      const next = event.relatedTarget;
      if (next instanceof Node && !event.currentTarget.contains(next)) setIsOpen(false);
    },
    handleRemove: (type: ContactProjectType) => {
      onToggle(type);
      triggerRef.current?.focus();
    },
  };
}
