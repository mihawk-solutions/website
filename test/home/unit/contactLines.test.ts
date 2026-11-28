import { describe, expect, it } from "vitest";
import { buildContactLines } from "@/features/home/utils/contactLines";

const REAL = {
  email: "hello@mihawksolutions.com",
  phone: "+20 100 123 4567",
  address: "12 Corniche Rd, Alexandria, Egypt",
  workingHours: "Sun–Thu, 9:00–17:00",
};

const PLACEHOLDERS = {
  email: "[EMAIL]",
  phone: "[PHONE]",
  address: "[ADDRESS], Alexandria, Egypt",
  workingHours: "[WORKING DAYS & HOURS]",
};

describe("buildContactLines", () => {
  it("links email and phone when real values are configured", () => {
    const lines = buildContactLines(REAL);
    expect(lines.map((line) => line.id)).toEqual(["email", "phone", "address", "hours"]);
    expect(lines[0].href).toBe("mailto:hello@mihawksolutions.com");
    expect(lines[1].href).toBe("tel:+201001234567");
    expect(lines[2].href).toBeNull();
    expect(lines[3].href).toBeNull();
  });

  it("leaves the phone line out while no phone number is set", () => {
    const lines = buildContactLines({ ...REAL, phone: "" });
    expect(lines.map((line) => line.id)).toEqual(["email", "address", "hours"]);
    expect(buildContactLines({ ...REAL, phone: "   " }).map((line) => line.id)).toEqual(["email", "address", "hours"]);
  });

  it("renders placeholders as plain text without links", () => {
    const lines = buildContactLines(PLACEHOLDERS);
    expect(lines.map((line) => line.text)).toEqual(Object.values(PLACEHOLDERS));
    expect(lines.every((line) => line.href === null)).toBe(true);
  });

  it("keeps email and phone left-to-right (for right-to-left pages) and leaves the rest direction-neutral", () => {
    expect(buildContactLines(REAL).map((line) => line.ltr)).toEqual([true, true, false, false]);
  });

  it("does not link an invalid email", () => {
    expect(buildContactLines({ ...REAL, email: "not-an-email" })[0].href).toBeNull();
  });
});
