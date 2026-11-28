import { cn } from "@/lib/cn";
import type { CardTone, CutCornerCardProps } from "./types";

const TONES: Record<CardTone, string> = {
  light: "border border-line bg-paper",
  dark: "bg-navy text-ivory",
};

/**
 * Card with the signature cut top-right corner. On hover it lifts and casts a soft shadow that follows the cut
 * corner: the outer wrapper carries the lift and the drop-shadow, because the clip-path on the inner element
 * would cut off a normal box-shadow.
 */
export function CutCornerCard({ tone = "light", className, children }: CutCornerCardProps) {
  return (
    <div className="card-lift-clipped h-full">
      <div className={cn("cut-corner flex h-full flex-col gap-3 p-8", TONES[tone], className)}>{children}</div>
    </div>
  );
}
