"use client";

import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import { useSection } from "./section-context";
import type { SectionHeadingProps, SectionTone } from "./types";

/** Gold text on light backgrounds uses the AA-safe ink tokens; sand needs the darker one. */
const LABEL_TONES: Record<SectionTone, string> = {
  ivory: "text-gold-ink",
  sand: "text-gold-ink-deep",
  navy: "text-gold",
};

const DESCRIPTION_TONES: Record<SectionTone, string> = {
  ivory: "text-slate",
  sand: "text-slate",
  navy: "text-mist",
};

const LAYOUTS = {
  split: "mb-12 flex-wrap items-end justify-between",
  flush: "flex-wrap items-end justify-between",
  center: "mb-10 flex-col items-center text-center",
} as const;

/** Mono label + title (+ optional accent, description and aside). The h2 id feeds the section's aria-labelledby. */
export function SectionHeading({
  label,
  title,
  accent,
  description,
  layout = "split",
  children,
}: SectionHeadingProps) {
  const { headingId, tone } = useSection();

  return (
    <Reveal className={cn("flex gap-6", LAYOUTS[layout])}>
      <div className="max-w-2xl">
        <p className={cn("mb-3.5 font-mono text-sm", LABEL_TONES[tone])}>{label}</p>
        <h2 id={headingId} className="text-heading">
          {title}
          {accent && (
            <>
              {" "}
              <span className="font-accent font-medium text-gold">{accent}</span>
            </>
          )}
        </h2>
      </div>
      {description && (
        <p className={cn("max-w-sm text-base leading-relaxed", DESCRIPTION_TONES[tone])}>{description}</p>
      )}
      {children}
    </Reveal>
  );
}
