import { cn } from "@/lib/cn";
import type { ButtonSize, ButtonVariant } from "./types";

const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-[10px] text-center no-underline transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  gold: "bg-gold font-extrabold text-navy hover:bg-ivory",
  navy: "bg-navy font-bold text-ivory hover:bg-navy-soft-3",
  outline: "border border-navy-edge font-bold text-ivory hover:border-gold hover:text-gold",
};

const SIZES: Record<ButtonSize, string> = {
  md: "px-5 py-3 text-[15px]",
  lg: "px-7 py-4 text-base",
};

/** One source of truth for the CTA look: gold solid, navy solid and outline. */
export function buttonStyles(variant: ButtonVariant, size: ButtonSize, extra?: string): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], extra);
}
