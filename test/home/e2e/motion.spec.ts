import { expect, test } from "./fixtures";

test.describe("motion (default)", () => {
  test("hides below-the-fold blocks until they scroll into view, then restores their normal styles", async ({ page }) => {
    await expect(page.locator("#contact [data-reveal]").first()).toBeAttached();

    await page.locator("#contact").scrollIntoViewIfNeeded();

    await expect(page.locator("#contact [data-reveal]")).toHaveCount(0);
    await expect(page.locator("#contact form")).toBeVisible();
    expect(await page.locator("#contact").evaluate((section) => section.querySelector("[style*='opacity']"))).toBeNull();
  });

  test("reveals every block after scrolling the whole page (nothing is left hidden)", async ({ page }) => {
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
    });

    await expect(page.locator("[data-reveal]")).toHaveCount(0, { timeout: 5000 });
  });

  test("animates the hero in with CSS (the headline is in the page, not waiting for JavaScript)", async ({ page }) => {
    const headline = page.getByRole("heading", { level: 1 });

    await expect(headline).toHaveCSS("animation-name", "enter-up");
    await expect(headline).toBeVisible();
  });

  test("keeps the hero arcs flowing outward from their corner", async ({ page }) => {
    const arcs = page.locator("section svg g");

    await expect(arcs.first()).toHaveCSS("animation-name", "arc-flow");
    const before = await arcs.first().evaluate((group) => group.getBoundingClientRect().left);
    await page.waitForTimeout(1500);
    const after = await arcs.first().evaluate((group) => group.getBoundingClientRect().left);

    expect(after).not.toBe(before);
  });

  test("opens and closes a FAQ answer with a height animation that settles", async ({ page }) => {
    const item = page.locator("#faq details").first();
    const body = item.locator("[data-details-body]");

    await item.locator("summary").click();
    await expect(item).toHaveAttribute("open", "");
    await expect(item).toHaveAttribute("data-state", "open");
    await expect(body).toHaveCSS("opacity", "1");
    await expect(body).not.toHaveAttribute("style", /height/);

    await item.locator("summary").click();
    await expect(item).toHaveAttribute("data-state", "closed");
    await expect(item).not.toHaveAttribute("open", "");
  });

  test("slides the mobile menu open and closed", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu button only exists on small screens.");

    await page.getByRole("button", { name: "Open menu" }).click();
    const menu = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(menu).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
  });

  test("shows every block when printing, even ones not scrolled into view", async ({ page }) => {
    await page.emulateMedia({ media: "print" });

    await expect(page.locator("#contact [data-reveal]").first()).toHaveCSS("opacity", "1");
  });
});

test.describe("motion (reduced motion)", () => {
  test.use({ reducedMotion: "reduce" });

  test("hides and animates nothing", async ({ page }) => {
    await expect(page.locator("[data-reveal]")).toHaveCount(0);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("animation-name", "none");
    await expect(page.locator("section svg g").first()).toHaveCSS("animation-name", "none");
    await expect(page.locator("#contact form")).toBeVisible();
  });

  test("toggles the FAQ natively, with no inline height or opacity", async ({ page }) => {
    const item = page.locator("#faq details").first();

    await item.locator("summary").click();

    await expect(item).toHaveAttribute("open", "");
    await expect(item.locator("[data-details-body]")).not.toHaveAttribute("style", /./);
  });
});
