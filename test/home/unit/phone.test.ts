import { describe, expect, it } from "vitest";
import { isPlaceholder } from "@/features/home/utils/placeholder";
import { buildWhatsAppUrl, normalizePhone } from "@/features/home/utils/phone";

describe("isPlaceholder", () => {
  it("detects bracketed owner placeholders", () => {
    expect(isPlaceholder("[PHONE]")).toBe(true);
    expect(isPlaceholder("[ADDRESS], Alexandria, Egypt")).toBe(true);
  });

  it("accepts real values", () => {
    expect(isPlaceholder("hello@mihawksolutions.com")).toBe(false);
    expect(isPlaceholder("")).toBe(false);
  });
});

describe("normalizePhone", () => {
  it("strips formatting characters and the plus sign", () => {
    expect(normalizePhone("+20 100 123 4567")).toBe("201001234567");
    expect(normalizePhone("(20) 100-123-4567")).toBe("201001234567");
  });

  it("drops a leading 00 international prefix", () => {
    expect(normalizePhone("0020 100 123 4567")).toBe("201001234567");
  });

  it("returns null for placeholders, empty and implausible numbers", () => {
    expect(normalizePhone("[PHONE]")).toBeNull();
    expect(normalizePhone("")).toBeNull();
    expect(normalizePhone("12345")).toBeNull();
    expect(normalizePhone("1".repeat(16))).toBeNull();
  });
});

describe("buildWhatsAppUrl", () => {
  it("builds a wa.me link from the configured phone", () => {
    expect(buildWhatsAppUrl("+20 100 123 4567")).toBe("https://wa.me/201001234567");
  });

  it("returns null while the phone is still a placeholder", () => {
    expect(buildWhatsAppUrl("[PHONE]")).toBeNull();
  });
});
