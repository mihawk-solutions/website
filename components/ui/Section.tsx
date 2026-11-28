import { cn } from "@/lib/cn";
import { SectionProvider } from "./section-context";
import type { SectionProps, SectionTone } from "./types";

const TONES: Record<SectionTone, string> = {
  ivory: "",
  sand: "bg-sand",
  navy: "bg-navy text-ivory",
};

const WIDTHS = { page: "max-w-page", narrow: "max-w-narrow" } as const;
const PADDING = { both: "section-y", bottom: "section-pb" } as const;

/** Page band: tone background, centered container, scroll reveal and the heading context. */
export function Section({
  id,
  tone = "ivory",
  padding = "both",
  width = "page",
  decoration,
  children,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      data-tone={tone === "navy" ? "navy" : undefined}
      className={cn("relative overflow-hidden", TONES[tone])}
    >
      {decoration}
      <div className={cn("relative mx-auto px-5 sm:px-8", WIDTHS[width], PADDING[padding])}>
        <SectionProvider item={{ headingId, tone }}>{children}</SectionProvider>
      </div>
    </section>
  );
}
