import { expect, SECTION_IDS, test } from "./fixtures";

test.describe("homepage", () => {
  test("renders the hero, every visible section and the footer", async ({ page }) => {
    await expect(page).toHaveTitle(/Mihawk Solutions/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("hawk’s precision.");

    for (const id of SECTION_IDS) {
      await expect(page.locator(`main section#${id}`)).toBeAttached();
    }
    await expect(page.getByRole("contentinfo")).toContainText("© 2026 Mihawk Solutions");
  });

  test("exposes Open Graph metadata with the horizontal logo", async ({ page }) => {
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      /mihawk-logo-horizontal\.png$/,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Mihawk Solutions/);
  });

  test("hides the Products and Selected Work sections", async ({ page }) => {
    await expect(page.locator("#products")).toHaveCount(0);
    await expect(page.locator("#work")).toHaveCount(0);
    await expect(page.locator("a[href=\"#products\"], a[href=\"#work\"]")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "See our work" })).toHaveCount(0);
  });

  test("FAQ items expand and collapse", async ({ page }) => {
    const item = page.locator("#faq details").first();
    await expect(item).not.toHaveAttribute("open", "");

    await item.locator("summary").click();
    await expect(item).toHaveAttribute("open", "");
    await expect(item.getByText(/written plan with a timeline/)).toBeVisible();

    await item.locator("summary").click();
    await expect(item).not.toHaveAttribute("open", "");
  });

  test("is the English, left-to-right page", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
    await expect(page).toHaveURL(/\/en$/);
  });

  test("language switch opens the same page in Arabic", async ({ page, isMobile }) => {
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    const group = page.getByRole("group", { name: "Language" });
    await expect(group.getByRole("button", { name: "EN" })).toHaveAttribute("aria-pressed", "true");

    await group.getByRole("button", { name: "عربي" }).click();

    await expect(page).toHaveURL(/\/ar$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("الصقر");
  });
});

test.describe("navigation", () => {
  test("desktop nav scrolls to the section", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop navigation is hidden on small screens.");

    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Process" }).click();

    await expect(page).toHaveURL(/\/en#process$/);
    await expect(page.locator("#process")).toBeInViewport();
  });

  test("mobile menu opens, navigates and closes", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu button only exists on small screens.");

    await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeHidden();
    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(menu).toBeVisible();

    await menu.getByRole("link", { name: "FAQ" }).click();

    await expect(page).toHaveURL(/\/en#faq$/);
    await expect(menu).toBeHidden();
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false");
  });

  test("mobile menu closes with Escape", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu button only exists on small screens.");

    await page.getByRole("button", { name: "Open menu" }).click();
    await page.keyboard.press("Escape");

    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeHidden();
  });
});
