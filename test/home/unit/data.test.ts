import { describe, expect, it } from "vitest";
import { PROJECT_TYPE_VALUES } from "@/features/home/data/contact";
import { ENGAGEMENT_PLANS } from "@/features/home/data/engagement";
import { FAQ_IDS, PAYMENTS_FAQ_ID } from "@/features/home/data/faq";
import { FOOTER_COLUMNS } from "@/features/home/data/footer";
import { LANGUAGES, NAV_LINKS } from "@/features/home/data/header";
import { CAPABILITY_IDS } from "@/features/home/data/hero";
import { OWNER_CONTENT } from "@/features/home/data/owner-content";
import { PROCESS_STEPS } from "@/features/home/data/process";
import { PRODUCTS } from "@/features/home/data/products";
import { SECTION_IDS } from "@/features/home/data/sections";
import { SERVICES } from "@/features/home/data/services";
import { PILLAR_IDS } from "@/features/home/data/why";

const sectionAnchors = Object.values(SECTION_IDS).map((id) => `#${id}`);
const unique = (values: readonly string[]) => new Set(values).size === values.length;
const ids = (items: Array<{ id: string }>) => items.map((item) => item.id);

describe("home structural data (text lives in messages/)", () => {
  it("has unique ids in every list (they are React keys and message keys)", () => {
    for (const list of [NAV_LINKS, SERVICES, PRODUCTS, PROCESS_STEPS, ENGAGEMENT_PLANS, FOOTER_COLUMNS]) {
      expect(unique(ids(list))).toBe(true);
    }
    for (const list of [CAPABILITY_IDS, PILLAR_IDS, FAQ_IDS, PROJECT_TYPE_VALUES]) {
      expect(unique(list)).toBe(true);
    }
  });

  it("points every nav and footer anchor at an existing section id", () => {
    const footerLinks = FOOTER_COLUMNS.flatMap((column) => column.links);
    for (const link of [...NAV_LINKS, ...footerLinks]) {
      if (link.href.startsWith("#")) expect(sectionAnchors).toContain(link.href);
    }
  });

  it("labels each language in its own script", () => {
    expect(LANGUAGES.map((language) => language.code)).toEqual(["en", "ar"]);
    expect(LANGUAGES.map((language) => language.label)).toEqual(["EN", "عربي"]);
  });

  it("defines six services with only the last one dark", () => {
    expect(SERVICES).toHaveLength(6);
    expect(SERVICES.map((service) => service.tone)).toEqual([...Array(5).fill("light"), "dark"]);
  });

  it("defines four pillars, four process steps (only the last is final) and five FAQ items", () => {
    expect(PILLAR_IDS).toHaveLength(4);
    expect(PROCESS_STEPS).toHaveLength(4);
    expect(PROCESS_STEPS.map((step) => step.isFinal)).toEqual([false, false, false, true]);
    expect(FAQ_IDS).toHaveLength(5);
  });

  it("highlights exactly one engagement plan", () => {
    expect(ENGAGEMENT_PLANS.filter((plan) => plan.featured)).toHaveLength(1);
  });

  it("links the two products to their subdomains, with the screenshot sourced from owner config", () => {
    expect(PRODUCTS.map((product) => product.href)).toEqual([
      "https://dental.mihawksolutions.com",
      "https://inventory.mihawksolutions.com",
    ]);
    expect(PRODUCTS[0].screenshotSrc).toBe(OWNER_CONTENT.productScreenshots.dental);
    expect(PRODUCTS[1].screenshotSrc).toBe(OWNER_CONTENT.productScreenshots.inventory);
  });

  it("provides owner text (address, hours, payment terms, three case studies) in every language", () => {
    for (const code of ["en", "ar"] as const) {
      const content = OWNER_CONTENT.localized[code];
      expect(content.address).not.toBe("");
      expect(content.workingHours).not.toBe("");
      expect(content.paymentTerms).not.toBe("");
      expect(content.caseStudies).toHaveLength(3);
    }
    expect(ids(OWNER_CONTENT.localized.ar.caseStudies)).toEqual(ids(OWNER_CONTENT.localized.en.caseStudies));
    expect(FAQ_IDS).toContain(PAYMENTS_FAQ_ID);
  });

  it("offers the five selectable project types", () => {
    expect(PROJECT_TYPE_VALUES).toEqual(["web", "mobile", "desktop", "saas", "other"]);
  });
});
