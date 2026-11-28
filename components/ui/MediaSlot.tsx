import Image from "next/image";
import { cn } from "@/lib/cn";
import type { MediaSlotProps, MediaTone, MediaToneStyles } from "./types";

const PLACEHOLDER_TONES: Record<MediaTone, MediaToneStyles> = {
  dark: {
    frame: "border border-dashed border-navy-edge bg-navy-soft",
    label: "text-gold",
    caption: "text-mist",
  },
  light: {
    frame: "border border-dashed border-line-strong bg-ivory",
    label: "text-gold-ink",
    caption: "text-slate",
  },
  navy: { frame: "bg-navy", label: "text-gold", caption: "text-mist" },
  gold: { frame: "bg-gold", label: "text-navy", caption: "text-navy" },
  "navy-soft": { frame: "bg-navy-soft-2", label: "text-gold", caption: "text-mist" },
};

const ASPECTS = { video: "aspect-video", photo: "aspect-4/3" } as const;

/**
 * Real image when `media.src` is set, otherwise a clearly marked placeholder.
 * The image source is a single config value (see features/home/data/owner-content.ts).
 */
export function MediaSlot({ media, tone, aspect, className }: MediaSlotProps) {
  const base = cn("relative overflow-hidden", ASPECTS[aspect], className);

  if (media.src) {
    return (
      <div className={base}>
        <Image
          src={media.src}
          alt={media.alt}
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover"
        />
      </div>
    );
  }

  const styles = PLACEHOLDER_TONES[tone];
  return (
    <div
      className={cn(base, "flex flex-col items-center justify-center gap-1.5", styles.frame)}
      data-placeholder="true"
    >
      <span className={cn("font-mono text-[13px]", styles.label)}>{media.label}</span>
      {media.caption && <span className={cn("text-sm", styles.caption)}>{media.caption}</span>}
    </div>
  );
}
