import type { SectionKey } from "../types";

/** Anchor ids. Nav links, footer links and CTAs all derive their hrefs from here. */
export const SECTION_IDS: Record<SectionKey, string> = {
  services: "services",
  why: "why-mihawk",
  products: "products",
  work: "work",
  process: "process",
  engagement: "engagement",
  faq: "faq",
  contact: "contact",
};

export const sectionHref = (key: SectionKey): string => `#${SECTION_IDS[key]}`;
