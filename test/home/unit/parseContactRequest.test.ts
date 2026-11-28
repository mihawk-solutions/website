// @vitest-environment node
import { describe, expect, it } from "vitest";
import { parseContactRequest } from "@/features/home/server/parseContactRequest";

const VALID = {
  name: "Mina Louis",
  email: "mina@example.com",
  projectTypes: ["web"],
  message: "We need a booking platform for our clinic.",
};

describe("parseContactRequest", () => {
  it("returns the request for a valid body", () => {
    expect(parseContactRequest(VALID)).toEqual(VALID);
  });

  it("trims the text fields and removes duplicate project types", () => {
    expect(
      parseContactRequest({ ...VALID, name: "  Mina  ", email: " mina@example.com ", projectTypes: ["web", "web", "saas"] }),
    ).toEqual({ ...VALID, name: "Mina", projectTypes: ["web", "saas"] });
  });

  it("returns the project types in option order, whatever order they arrive in", () => {
    expect(parseContactRequest({ ...VALID, projectTypes: ["other", "saas", "web"] })?.projectTypes).toEqual([
      "web",
      "saas",
      "other",
    ]);
  });

  it("ignores unknown extra fields instead of passing them on", () => {
    expect(parseContactRequest({ ...VALID, isAdmin: true })).toEqual(VALID);
  });

  it.each([null, undefined, "text", 42, [], true])("rejects %j as a body", (body) => {
    expect(parseContactRequest(body)).toBeNull();
  });

  it("rejects a wrong shape (non-string fields, non-array project types)", () => {
    expect(parseContactRequest({ ...VALID, email: ["a@b.co"] })).toBeNull();
    expect(parseContactRequest({ ...VALID, message: { text: "hi" } })).toBeNull();
    expect(parseContactRequest({ ...VALID, projectTypes: "web" })).toBeNull();
    expect(parseContactRequest({ ...VALID, projectTypes: [null] })).toBeNull();
  });

  it("applies the same validation rules as the browser form", () => {
    expect(parseContactRequest({ ...VALID, name: "A" })).toBeNull();
    expect(parseContactRequest({ ...VALID, email: "a@b" })).toBeNull();
    expect(parseContactRequest({ ...VALID, projectTypes: [] })).toBeNull();
    expect(parseContactRequest({ ...VALID, projectTypes: ["erp-crm"] })).toBeNull();
    expect(parseContactRequest({ ...VALID, message: "too short" })).toBeNull();
  });
});
