import { expect, test } from "@playwright/test";

test.describe("Arabic page (/ar)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/ar");
  });

  test("is Arabic, right-to-left, with Arabic metadata", async ({ page }) => {
    await expect(page.locator("html")).toHaveAttribute("lang", "ar");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page).toHaveTitle(/شركة برمجيات/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("نصنع برمجياتنا بدقّة الصقر.");
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute("content", "ar_EG");
  });

  test("keeps the code card left-to-right and does not scroll sideways", async ({ page }) => {
    await expect(page.getByRole("figure", { name: "mihawk.config.ts" })).toHaveAttribute("dir", "ltr");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test("shows Arabic validation errors", async ({ page }) => {
    await page.getByRole("button", { name: "إرسال الرسالة" }).click();

    await expect(page.getByText("يرجى إدخال اسمك.")).toBeVisible();
    await expect(page.getByText("يرجى اختيار نوع مشروع واحد على الأقل.")).toBeVisible();
    await expect(page.getByLabel("الاسم")).toBeFocused();
  });

  test("selects project types as chips", async ({ page }) => {
    await page.getByLabel("نوع المشروع").click();
    await page.getByRole("checkbox", { name: "تطبيق سطح المكتب" }).check();
    await page.getByRole("checkbox", { name: "منصة SaaS" }).check();

    await expect(page.getByRole("list", { name: "أنواع المشاريع المختارة" })).toContainText("منصة SaaS");
    await page.getByRole("button", { name: "إزالة منصة SaaS" }).click();
    await expect(page.getByRole("list", { name: "أنواع المشاريع المختارة" })).not.toContainText("منصة SaaS");
  });

  test("mobile menu works in Arabic", async ({ page, isMobile }) => {
    test.skip(!isMobile, "The menu button only exists on small screens.");

    await page.getByRole("button", { name: "فتح القائمة" }).click();
    const menu = page.getByRole("navigation", { name: "قائمة التنقل للجوال" });
    await expect(menu).toBeVisible();

    await menu.getByRole("link", { name: "الأسئلة الشائعة" }).click();
    await expect(page).toHaveURL(/\/ar#faq$/);
    await expect(menu).toBeHidden();
  });

  test("language switch returns to the English page", async ({ page, isMobile }) => {
    if (isMobile) await page.getByRole("button", { name: "فتح القائمة" }).click();
    const group = page.getByRole("group", { name: "اللغة" });
    await expect(group.getByRole("button", { name: "عربي" })).toHaveAttribute("aria-pressed", "true");

    await group.getByRole("button", { name: "EN" }).click();

    await expect(page).toHaveURL(/\/en$/);
    await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
  });

  test("declares both languages as alternates", async ({ page }) => {
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute("href", /\/en$/);
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute("href", /\/ar$/);
    await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute("href", /\/en$/);
  });
});

test.describe("locale routing", () => {
  test("redirects / to the English page for an English browser", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });

  test.describe("Arabic browser", () => {
    test.use({ locale: "ar" });

    test("redirects / to the Arabic page", async ({ page }) => {
      await page.goto("/");
      await expect(page).toHaveURL(/\/ar$/);
    });
  });

  test("renders the localized 404 page for unknown paths", async ({ page }) => {
    await page.goto("/en/does-not-exist");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(1);

    await page.goto("/ar/does-not-exist");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("الصفحة غير موجودة");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  });

  test("treats an unsupported locale as not found", async ({ page }) => {
    await page.goto("/fr");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page not found");
  });
});
