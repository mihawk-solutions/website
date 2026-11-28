/** Browser UI color. Metadata needs a literal value; it mirrors the `navy` token in app/styles/tokens.css. */
export const THEME_COLOR = "#0f1b2d";

/** Logo files, used exactly as provided (never recolored, filtered or inverted). Intrinsic sizes are the file sizes. */
export const LOGOS = {
  horizontal: {
    src: "/brand/mihawk-logo-horizontal.png",
    width: 990,
    height: 324,
    alt: "Mihawk Solutions",
  },
  vertical: {
    src: "/brand/mihawk-logo-vertical.png",
    width: 674,
    height: 588,
    alt: "Mihawk Solutions",
  },
} as const;
