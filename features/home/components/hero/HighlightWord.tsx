import type { HighlightWordProps } from "./types";

/** The gold headline word with the hand-drawn underline stroke (decorative). */
export function HighlightWord({ children }: HighlightWordProps) {
  return (
    <span className="relative whitespace-nowrap text-gold">
      {children}
      <svg
        viewBox="0 0 300 18"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="absolute start-0 -bottom-3.5 h-[18px] w-full rtl:-scale-x-100"
      >
        <path
          d="M2 14C80 2 210 2 298 10"
          pathLength={1}
          className="draw-stroke stroke-gold [--draw-duration:0.8s] [--i:5]"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
