import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

test.describe("contact form", () => {
  test("shows validation errors for an empty submission", async ({ page }) => {
    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expect(page.getByText("Please enter your email.")).toBeVisible();
    await expect(page.getByText("Please choose at least one project type.")).toBeVisible();
    await expect(page.getByText("Please tell us a little about your project.")).toBeVisible();
    await expect(page.getByLabel("Name")).toBeFocused();
  });

  async function fillValidForm(page: Page) {
    await page.getByLabel("Name").fill("Mina Louis");
    await page.getByLabel("Email").fill("mina@example.com");
    await page.getByLabel("Project type").click();
    await page.getByRole("checkbox", { name: "SaaS platform" }).check();
    await page.getByRole("checkbox", { name: "Desktop application" }).check();
    await expect(page.getByRole("list", { name: "Selected project types" })).toContainText("Desktop application");
    await page.getByLabel("Tell us more").fill("We want a SaaS platform for three shops.");
  }

  test("sends the message to /api/contact and shows the success banner", async ({ page }) => {
    let body: unknown;
    await page.route("**/api/contact", async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200, json: { success: true } });
    });
    await fillValidForm(page);

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByText("Thank you! Your message has been sent")).toBeVisible();
    expect(body).toEqual({
      name: "Mina Louis",
      email: "mina@example.com",
      projectTypes: ["desktop", "saas"],
      message: "We want a SaaS platform for three shops.",
    });
    await expect(page.getByLabel("Name")).toHaveValue("");
  });

  test("shows the error banner and keeps the typed values when the server fails", async ({ page }) => {
    await page.route("**/api/contact", (route) =>
      route.fulfill({ status: 502, json: { success: false, message: "Message could not be sent" } }),
    );
    await fillValidForm(page);

    await page.getByRole("button", { name: "Send message" }).click();

    await expect(page.getByRole("alert")).toContainText("we couldn’t send your message");
    await expect(page.getByLabel("Name")).toHaveValue("Mina Louis");
  });

  test("shows the info email and working hours, with no phone or WhatsApp while no phone is set", async ({ page }) => {
    const details = page.getByRole("group", { name: "Contact details" });

    await expect(details.getByRole("link", { name: "info@mihawksolutions.com" })).toHaveAttribute(
      "href",
      "mailto:info@mihawksolutions.com",
    );
    await expect(details).toContainText("Every day except Friday, 9:00 AM – 7:00 PM");
    await expect(page.getByText("Chat on WhatsApp")).toHaveCount(0);
  });
});
