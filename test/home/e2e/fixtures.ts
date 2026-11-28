import { expect, test as base } from "@playwright/test";

interface HomeFixtures {
  /** Opens the English homepage (/en) before each test. */
  home: void;
}

export const test = base.extend<HomeFixtures>({
  home: [
    async ({ page }, provide) => {
      await page.goto("/en");
      await provide();
    },
    { auto: true },
  ],
});

export { expect };

/** Visible section ids in design order (hero has none). Products and Work are hidden, see data/visibility.ts. */
export const SECTION_IDS = [
  "services",
  "why-mihawk",
  "process",
  "engagement",
  "faq",
  "contact",
] as const;
