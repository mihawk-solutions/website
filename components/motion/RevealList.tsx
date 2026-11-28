"use client";

import { useReveal } from "@/hooks/useReveal";
import type { RevealListProps } from "./types";

/** A list whose items fade up one after another as the list scrolls into view. */
export function RevealList({ ordered = false, className, children }: RevealListProps) {
  const ref = useReveal({ children: true });

  return ordered ? (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  ) : (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  );
}
