import type { IconName } from "./types";

/** SVG path data per icon (24×24 viewBox, stroked with currentColor). */
export const ICON_PATHS: Record<IconName, string[]> = {
  web: ["M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M8 21h8M12 17v4"],
  mobile: ["M9 2h6a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M11 18h2"],
  systems: ["M4 7h16M4 12h16M4 17h10"],
  design: [
    "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
    "M12 2v3M12 19v3M2 12h3M19 12h3",
    "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16z",
  ],
  cloud: ["M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H7z"],
  support: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 7v5l3 3"],
  check: ["M20 6 9 17l-5-5"],
  menu: ["M4 7h16M4 12h16M4 17h10"],
  close: ["M6 6l12 12M18 6 6 18"],
  chevron: ["M6 9l6 6 6-6"],
  whatsapp: ["M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.4A9 9 0 1 1 21 12z"],
};
