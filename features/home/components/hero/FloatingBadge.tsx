import { cn } from "@/lib/cn";
import type { FloatingBadgeProps } from "./types";

const TONES = {
  ivory: "bg-ivory text-navy",
  gold: "bg-gold text-navy",
} as const;

/** Small card that floats over the code window. Position it with `className`. */
export function FloatingBadge({ tone, className, children }: FloatingBadgeProps) {
  return (
    <div className={cn("absolute rounded-xl shadow-float", TONES[tone], className)}>{children}</div>
  );
}
