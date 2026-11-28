import { Cairo, Cormorant_Garamond, JetBrains_Mono, Manrope } from "next/font/google";

/** Manrope 400–800: UI and headings. */
export const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/** JetBrains Mono: section labels, pills and the code card. */
export const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

/** Cormorant Garamond italic 500: the "Smart solutions." accent only. */
export const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: "italic",
  weight: "500",
  display: "swap",
});

/**
 * Cairo supplies the Arabic glyphs. It sits after the Latin fonts in every font stack, so the browser
 * only uses it for Arabic characters and only downloads it when Arabic text is on the page.
 */
export const cairo = Cairo({
  variable: "--font-arabic",
  subsets: ["arabic"],
  display: "swap",
  preload: false,
});

export const fontVariables = `${manrope.variable} ${jetbrainsMono.variable} ${cormorant.variable} ${cairo.variable}`;
