// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { getMailConfig } from "@/features/home/server/mailConfig";

afterEach(() => vi.unstubAllEnvs());

function setEnv(values: Partial<Record<"RESEND_API_KEY" | "CONTACT_FROM_EMAIL" | "CONTACT_TO_EMAIL", string>>) {
  vi.stubEnv("RESEND_API_KEY", values.RESEND_API_KEY ?? "");
  vi.stubEnv("CONTACT_FROM_EMAIL", values.CONTACT_FROM_EMAIL ?? "");
  vi.stubEnv("CONTACT_TO_EMAIL", values.CONTACT_TO_EMAIL ?? "");
}

describe("getMailConfig", () => {
  it("returns the key, the sender and the recipients", () => {
    setEnv({ RESEND_API_KEY: " re_key ", CONTACT_FROM_EMAIL: "Mihawk <no-reply@mihawksolutions.com>", CONTACT_TO_EMAIL: "a@x.co" });

    expect(getMailConfig()).toEqual({
      apiKey: "re_key",
      from: "Mihawk <no-reply@mihawksolutions.com>",
      to: ["a@x.co"],
    });
  });

  it("splits several recipients on commas and ignores blanks", () => {
    setEnv({ RESEND_API_KEY: "k", CONTACT_FROM_EMAIL: "f@x.co", CONTACT_TO_EMAIL: "a@x.co, b@x.co ,, " });
    expect(getMailConfig()?.to).toEqual(["a@x.co", "b@x.co"]);
  });

  it.each([
    ["the API key", { CONTACT_FROM_EMAIL: "f@x.co", CONTACT_TO_EMAIL: "a@x.co" }],
    ["the sender", { RESEND_API_KEY: "k", CONTACT_TO_EMAIL: "a@x.co" }],
    ["the recipient", { RESEND_API_KEY: "k", CONTACT_FROM_EMAIL: "f@x.co" }],
    ["only whitespace recipients", { RESEND_API_KEY: "k", CONTACT_FROM_EMAIL: "f@x.co", CONTACT_TO_EMAIL: " , " }],
  ])("returns null without %s", (_label, values) => {
    setEnv(values);
    expect(getMailConfig()).toBeNull();
  });
});
