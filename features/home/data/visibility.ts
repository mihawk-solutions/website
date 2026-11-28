import type { SectionKey } from "../types";

/**
 * Sections that are hidden for now. Their components and data are kept, so showing one again
 * is a one-line change: remove its key from this list.
 * Hidden sections are skipped everywhere: the page, the header nav, the hero CTA and the footer.
 */
export const HIDDEN_SECTIONS: readonly SectionKey[] = ["products", "work"];

export const isSectionVisible = (key: SectionKey): boolean => !HIDDEN_SECTIONS.includes(key);

/** Keeps the items that are not tied to a hidden section. */
export function filterVisible<T extends { section?: SectionKey }>(items: T[]): T[] {
  return items.filter((item) => !item.section || isSectionVisible(item.section));
}
