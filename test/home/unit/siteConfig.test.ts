// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("SITE.contactEndpoint", () => {
  it("defaults to the built-in /api/contact route (Resend)", async () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_ENDPOINT", undefined);
    const { SITE } = await import("@/config/site");
    expect(SITE.contactEndpoint).toBe("/api/contact");
  });

  it("can be pointed at another API with NEXT_PUBLIC_CONTACT_ENDPOINT", async () => {
    vi.stubEnv("NEXT_PUBLIC_CONTACT_ENDPOINT", "https://api.example.test/contact");
    const { SITE } = await import("@/config/site");
    expect(SITE.contactEndpoint).toBe("https://api.example.test/contact");
  });
});
