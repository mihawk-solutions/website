import type { FooterColumnDef } from "../types";
import { sectionHref } from "./sections";
import { filterVisible } from "./visibility";

/** Titles and link labels come from messages: `footer.columns.<column id>.title|links.<link id>`. */
export const FOOTER_COLUMNS: FooterColumnDef[] = [
  {
    id: "services",
    links: [
      { id: "web-mobile", href: sectionHref("services") },
      { id: "erp-crm", href: sectionHref("services") },
      { id: "cloud-support", href: sectionHref("services") },
    ],
  },
  {
    id: "products",
    section: "products",
    links: [
      { id: "dental", href: "https://dental.mihawksolutions.com" },
      { id: "inventory", href: "https://inventory.mihawksolutions.com" },
    ],
  },
  {
    id: "company",
    links: [
      { id: "work", href: sectionHref("work"), section: "work" },
      { id: "process", href: sectionHref("process") },
      { id: "contact", href: sectionHref("contact") },
    ],
  },
];

/** The footer columns that are currently shown (hidden sections and their links are filtered out). */
export const VISIBLE_FOOTER_COLUMNS = filterVisible(FOOTER_COLUMNS).map((column) => ({
  ...column,
  links: filterVisible(column.links),
}));
