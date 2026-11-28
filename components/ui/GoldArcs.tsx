import { cn } from "@/lib/cn";
import { ARC_PRESETS } from "./arcs";
import type { GoldArcsProps } from "./types";

/** Stagger (see .draw-stroke) so the arcs draw one after another when `draw` is on. */
const DRAW_ORDER = ["[--i:1]", "[--i:2]", "[--i:3]"] as const;

/**
 * Decorative arcs reused in the Hero, Why Mihawk and Contact sections. Position it with `className`.
 * `draw` draws the lines in once on load; `flow` then moves all the arcs together, as one set, outward from
 * the corner they curve around (the end dot travels with them). Moving the set as a whole keeps the spacing
 * between the arcs constant, so they never cross or drift out of step. Both are CSS-only and off under
 * reduced motion.
 */
export function GoldArcs({ variant, draw = false, flow = false, className }: GoldArcsProps) {
  const { tone, paths, dot } = ARC_PRESETS[variant];
  const strokeClass = tone === "gold" ? "stroke-gold" : "stroke-navy";

  return (
    <svg
      viewBox="0 0 900 900"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("pointer-events-none absolute rtl:-scale-x-100", className)}
    >
      <g className={cn(flow && "arc-flow")}>
        {paths.map((path, index) => (
          <path
            key={path.d}
            d={path.d}
            pathLength={draw ? 1 : undefined}
            className={cn(strokeClass, draw && `draw-stroke ${DRAW_ORDER[index]}`)}
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
          />
        ))}
        {dot && <circle cx={820} cy={150} r={6} className={cn("fill-gold", draw && "pop-in [--i:11]")} />}
      </g>
    </svg>
  );
}
