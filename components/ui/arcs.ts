import type { ArcPreset, ArcVariant } from "./types";

const PRIMARY_ARC = "M120 820C160 460 420 200 820 150";

/** Path/opacity presets for the decorative arc SVG, per placement. */
export const ARC_PRESETS: Record<ArcVariant, ArcPreset> = {
  hero: {
    tone: "gold",
    dot: true,
    paths: [
      { d: PRIMARY_ARC, width: 2, opacity: 1 },
      { d: "M200 860C230 540 460 300 860 250", width: 1.5, opacity: 0.55 },
      { d: "M290 900C310 630 510 410 900 360", width: 1, opacity: 0.3 },
    ],
  },
  subtle: {
    tone: "gold",
    dot: false,
    paths: [
      { d: PRIMARY_ARC, width: 2, opacity: 0.35 },
      { d: "M200 860C230 540 460 300 860 250", width: 1.5, opacity: 0.2 },
    ],
  },
  ink: {
    tone: "navy",
    dot: false,
    paths: [
      { d: PRIMARY_ARC, width: 3, opacity: 0.18 },
      { d: "M220 880C250 560 470 320 880 270", width: 2, opacity: 0.12 },
    ],
  },
};
