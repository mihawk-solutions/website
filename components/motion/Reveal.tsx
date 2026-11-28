"use client";

import { useReveal } from "@/hooks/useReveal";
import type { RevealProps } from "./types";

/** Fades its content up when it scrolls into view. Visible from the start; see `useReveal`. */
export function Reveal({ className, children }: RevealProps) {
  const ref = useReveal();

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
