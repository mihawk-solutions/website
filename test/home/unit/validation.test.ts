import { describe, expect, it } from "vitest";
import { FORM_LIMITS } from "@/features/home/data/contact";
import type { ContactFormValues } from "@/features/home/types";
import {
  EMAIL_PATTERN,
  normalizeContactValues,
  validateContactField,
  validateContactForm,
} from "@/features/home/utils/validation";

const VALID: ContactFormValues = {
  name: "Mina Louis",
  email: "mina@example.com",
  projectTypes: ["web"],
  message: "We need a booking platform for our clinic.",
};

/** Rules return the key of a `validation` message; the UI translates it (see messages.test.ts). */
describe("validateContactForm", () => {
  it("returns no errors for a valid form", () => {
    expect(validateContactForm(VALID)).toEqual({});
  });

  it("flags every empty required field", () => {
    const errors = validateContactForm({ name: "  ", email: "", projectTypes: [], message: "" });
    expect(errors).toEqual({
      name: "nameRequired",
      email: "emailRequired",
      projectTypes: "projectTypesRequired",
      message: "messageRequired",
    });
  });

  it("enforces name and message length limits", () => {
    expect(validateContactField("name", { ...VALID, name: "A" })).toBe("nameShort");
    expect(validateContactField("name", { ...VALID, name: "A".repeat(FORM_LIMITS.nameMax + 1) })).toBe(
      "nameLong",
    );
    expect(validateContactField("message", { ...VALID, message: "too short" })).toBe(
      "messageShort",
    );
    expect(
      validateContactField("message", { ...VALID, message: "x".repeat(FORM_LIMITS.messageMax + 1) }),
    ).toBe("messageLong");
  });

  it("measures length after trimming", () => {
    const padded = `  ${"x".repeat(FORM_LIMITS.messageMin - 1)}  `;
    expect(validateContactField("message", { ...VALID, message: padded })).toBe("messageShort");
  });

  it("rejects malformed emails and accepts valid ones", () => {
    for (const email of ["plain", "a@b", "a b@c.com", "@c.com"]) {
      expect(validateContactField("email", { ...VALID, email })).toBe("emailInvalid");
    }
    expect(EMAIL_PATTERN.test("hello@mihawksolutions.com")).toBe(true);
  });

  it("requires at least one project type", () => {
    expect(validateContactField("projectTypes", { ...VALID, projectTypes: [] })).toBe(
      "projectTypesRequired",
    );
  });

  it("accepts several project types", () => {
    expect(validateContactField("projectTypes", { ...VALID, projectTypes: ["web", "desktop", "saas"] })).toBeUndefined();
  });

  it("rejects an unknown project type, even next to a valid one", () => {
    const tampered = { ...VALID, projectTypes: ["web", "nope"] } as unknown as ContactFormValues;
    expect(validateContactField("projectTypes", tampered)).toBe("projectTypesRequired");
  });
});

describe("normalizeContactValues", () => {
  it("trims free-text fields and keeps the project type", () => {
    expect(
      normalizeContactValues({ ...VALID, name: "  Mina  ", email: " a@b.co ", message: "  hello there!  " }),
    ).toEqual({ ...VALID, name: "Mina", email: "a@b.co", message: "hello there!" });
  });
});
