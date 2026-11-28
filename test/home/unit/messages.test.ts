// @vitest-environment node
import { createTranslator } from "next-intl";
import { describe, expect, it } from "vitest";
import { PROJECT_TYPE_VALUES } from "@/features/home/data/contact";
import { ENGAGEMENT_PLANS } from "@/features/home/data/engagement";
import { FAQ_IDS, PAYMENTS_FAQ_ID } from "@/features/home/data/faq";
import { FOOTER_COLUMNS } from "@/features/home/data/footer";
import { NAV_LINKS } from "@/features/home/data/header";
import { CAPABILITY_IDS } from "@/features/home/data/hero";
import { PROCESS_STEPS } from "@/features/home/data/process";
import { PRODUCTS } from "@/features/home/data/products";
import { SERVICES } from "@/features/home/data/services";
import { PILLAR_IDS } from "@/features/home/data/why";
import { loadMessages, MESSAGE_NAMESPACES } from "@/services/i18n/messages";
import { routing } from "@/services/i18n/routing";

interface Tree {
  [key: string]: string | Tree;
}

const LOCALES = routing.locales;
const MESSAGES = { en: await loadMessages("en"), ar: await loadMessages("ar") };

function flatten(tree: Tree, prefix = ""): Record<string, string> {
  return Object.entries(tree).reduce<Record<string, string>>((flat, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? { ...flat, [path]: value } : { ...flat, ...flatten(value, path) };
  }, {});
}

const FLAT = { en: flatten(MESSAGES.en), ar: flatten(MESSAGES.ar) };
const KEYS = Object.keys(FLAT.en).sort();
const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort();
const tags = (text: string) => [...text.matchAll(/<(\w+)>/g)].map((match) => match[1]).sort();

/** Strings that are intentionally identical in English and Arabic (brand names, product terms). */
const SAME_IN_BOTH = [
  "footer.columns.products.links.dental",
  "footer.columns.products.links.inventory",
  "hero.capabilities.saas",
  "hero.capabilities.erp-crm",
];

describe("messages", () => {
  it("ships exactly the namespaces the loader lists, for every locale", () => {
    for (const locale of LOCALES) {
      expect(Object.keys(MESSAGES[locale]).sort()).toEqual([...MESSAGE_NAMESPACES].sort());
    }
  });

  it("has the same keys in every locale", () => {
    expect(Object.keys(FLAT.ar).sort()).toEqual(KEYS);
  });

  it("has no empty strings and no straight apostrophes (an ICU escape character)", () => {
    for (const locale of LOCALES) {
      for (const [key, text] of Object.entries(FLAT[locale])) {
        expect(text.trim(), `${locale}:${key}`).not.toBe("");
        expect(text, `${locale}:${key}`).not.toContain("'");
      }
    }
  });

  it("uses the same placeholders and rich-text tags in every locale", () => {
    for (const key of KEYS) {
      expect(placeholders(FLAT.ar[key]), key).toEqual(placeholders(FLAT.en[key]));
      expect(tags(FLAT.ar[key]), key).toEqual(tags(FLAT.en[key]));
    }
  });

  it("parses and formats every message in every locale (real ICU, no formatting errors)", () => {
    for (const locale of LOCALES) {
      const errors: string[] = [];
      const t = createTranslator({ locale, messages: MESSAGES[locale], onError: (error) => errors.push(error.message) });

      for (const key of KEYS) {
        const values = Object.fromEntries(placeholders(FLAT.en[key]).map((name) => [name, "X"]));
        const tagNames = tags(FLAT.en[key]);
        if (tagNames.length > 0) {
          t.rich(key, { ...values, ...Object.fromEntries(tagNames.map((tag) => [tag, (chunks: unknown) => String(chunks)])) });
        } else {
          t(key, values);
        }
      }
      expect(errors, locale).toEqual([]);
    }
  });

  it("translates every string (only brand and product terms stay identical)", () => {
    const identical = KEYS.filter((key) => FLAT.ar[key] === FLAT.en[key]);
    expect(identical.sort()).toEqual([...SAME_IN_BOTH].sort());
  });

  it("keeps the section labels numbered 01 – 07 in design order in both languages", () => {
    const order = ["services", "why", "products", "work", "process", "engagement", "faq"];
    for (const locale of LOCALES) {
      const labels = order.map((key) => FLAT[locale][`sections.${key}.label`]);
      labels.forEach((label, index) => expect(label.startsWith(`0${index + 1} —`), `${locale}:${label}`).toBe(true));
    }
    expect(FLAT.en["sections.services.label"]).toBe("01 — services");
  });

  it("has copy for every structural id in both locales", () => {
    const expected = [
      ...NAV_LINKS.map((link) => `header.nav.${link.id}`),
      ...CAPABILITY_IDS.map((id) => `hero.capabilities.${id}`),
      ...SERVICES.flatMap((s) => [`services.items.${s.id}.title`, `services.items.${s.id}.description`]),
      ...PILLAR_IDS.flatMap((id) => [`why.pillars.${id}.title`, `why.pillars.${id}.description`]),
      ...PRODUCTS.flatMap((p) => [`products.items.${p.id}.tag`, `products.items.${p.id}.description`]),
      ...PROCESS_STEPS.flatMap((s) => [`process.steps.${s.id}.title`, `process.steps.${s.id}.description`]),
      ...ENGAGEMENT_PLANS.flatMap((p) => ["tag", "title", "description"].map((f) => `engagement.plans.${p.id}.${f}`)),
      ...FAQ_IDS.map((id) => `faq.items.${id}.question`),
      ...FAQ_IDS.filter((id) => id !== PAYMENTS_FAQ_ID).map((id) => `faq.items.${id}.answer`),
      ...FOOTER_COLUMNS.flatMap((c) => [`footer.columns.${c.id}.title`, ...c.links.map((l) => `footer.columns.${c.id}.links.${l.id}`)]),
      ...PROJECT_TYPE_VALUES.map((value) => `contact.projectTypes.options.${value}`),
      ...["nameRequired", "nameShort", "nameLong", "emailRequired", "emailInvalid", "projectTypesRequired", "messageRequired", "messageShort", "messageLong"].map((k) => `validation.${k}`),
    ];
    for (const locale of LOCALES) {
      for (const key of expected) expect(FLAT[locale][key], `${locale}:${key}`).toBeDefined();
    }
  });

  it("keeps the hero headline as one rich-text message so the highlight can sit anywhere in the sentence", () => {
    expect(tags(FLAT.en["hero.headline"])).toEqual(["highlight"]);
    expect(tags(FLAT.ar["hero.headline"])).toEqual(["highlight"]);
  });
});
