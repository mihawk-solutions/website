import { expect, test } from "@playwright/test";

/**
 * Only requests that are rejected before any email is sent. A valid body is never posted to the real
 * route here: with Resend configured in .env.local it would send real mail.
 */
test.describe("POST /api/contact (rejections)", () => {
  test("answers 400 for an invalid message", async ({ request }) => {
    const response = await request.post("/api/contact", {
      data: { name: "", email: "nope", projectTypes: [], message: "" },
    });

    expect(response.status()).toBe(400);
    expect(await response.json()).toEqual({ success: false, message: "Invalid request" });
  });

  test("answers 400 for a body that is not JSON", async ({ request }) => {
    const response = await request.post("/api/contact", {
      headers: { "content-type": "application/json" },
      data: "{not json",
    });

    expect(response.status()).toBe(400);
  });

  test("answers 413 for an oversized body", async ({ request }) => {
    const response = await request.post("/api/contact", {
      data: { name: "Mina", email: "mina@example.com", projectTypes: ["web"], message: "x".repeat(20_000) },
    });

    expect(response.status()).toBe(413);
  });

  test("only accepts POST", async ({ request }) => {
    expect((await request.get("/api/contact")).status()).toBe(405);
  });
});
