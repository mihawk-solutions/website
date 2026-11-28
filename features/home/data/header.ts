import type { LanguageOption, NavLinkDef } from "../types";
import { sectionHref } from "./sections";
import { filterVisible } from "./visibility";

/** Link labels come from messages: `header.nav.<id>`. */
export const NAV_LINKS: NavLinkDef[] = [
  { id: "services", href: sectionHref("services") },
  { id: "products", href: sectionHref("products"), section: "products" },
  { id: "work", href: sectionHref("work"), section: "work" },
  { id: "process", href: sectionHref("process") },
  { id: "faq", href: sectionHref("faq") },
];

/** The nav links that are currently shown (hidden sections are filtered out). */
export const VISIBLE_NAV_LINKS = filterVisible(NAV_LINKS);

/** Each language is labelled in its own script, so these are not translated. */
export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "عربي", name: "العربية" },
];

export const HEADER_CTA_HREF = sectionHref("contact");
