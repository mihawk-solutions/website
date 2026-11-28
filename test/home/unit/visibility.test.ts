import { describe, expect, it } from "vitest";
import { FOOTER_COLUMNS, VISIBLE_FOOTER_COLUMNS } from "@/features/home/data/footer";
import { HERO_SECONDARY_HREF } from "@/features/home/data/hero";
import { NAV_LINKS, VISIBLE_NAV_LINKS } from "@/features/home/data/header";
import { filterVisible, HIDDEN_SECTIONS, isSectionVisible } from "@/features/home/data/visibility";

describe("section visibility", () => {
  it("hides Products and Selected Work for now", () => {
    expect([...HIDDEN_SECTIONS]).toEqual(["products", "work"]);
    expect(isSectionVisible("products")).toBe(false);
    expect(isSectionVisible("work")).toBe(false);
    expect(isSectionVisible("services")).toBe(true);
    expect(isSectionVisible("contact")).toBe(true);
  });

  it("filterVisible drops only items tied to a hidden section", () => {
    const items = [{ id: "a" }, { id: "b", section: "products" as const }, { id: "c", section: "faq" as const }];
    expect(filterVisible(items).map((item) => item.id)).toEqual(["a", "c"]);
  });

  it("removes the Products and Work links from the nav but keeps the data", () => {
    expect(NAV_LINKS.map((link) => link.id)).toEqual(["services", "products", "work", "process", "faq"]);
    expect(VISIBLE_NAV_LINKS.map((link) => link.id)).toEqual(["services", "process", "faq"]);
  });

  it("removes the Products column and the Work link from the footer but keeps the data", () => {
    expect(FOOTER_COLUMNS.map((column) => column.id)).toEqual(["services", "products", "company"]);
    expect(VISIBLE_FOOTER_COLUMNS.map((column) => column.id)).toEqual(["services", "company"]);
    expect(VISIBLE_FOOTER_COLUMNS[1].links.map((link) => link.id)).toEqual(["process", "contact"]);
  });

  it("omits the hero CTA that points at Selected Work", () => {
    expect(HERO_SECONDARY_HREF).toBeNull();
  });
});
