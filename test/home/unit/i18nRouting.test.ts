// @vitest-environment node
import { describe, expect, it } from "vitest";
import { OWNER_CONTENT } from "@/features/home/data/owner-content";
import { buildContactLines } from "@/features/home/utils/contactLines";
import { getContactDetails, getLocalizedOwnerContent } from "@/features/home/utils/ownerContent";
import { LOCALE_DIRECTIONS, localeDirection, routing } from "@/services/i18n/routing";

describe("i18n routing", () => {
  it("ships English and Arabic with the locale always in the URL, English as the default", () => {
    expect([...routing.locales]).toEqual(["en", "ar"]);
    expect(routing.defaultLocale).toBe("en");
    expect(routing.localePrefix).toBe("always");
  });

  it("lays Arabic out right-to-left and English left-to-right", () => {
    expect(localeDirection("ar")).toBe("rtl");
    expect(localeDirection("en")).toBe("ltr");
    expect(Object.keys(LOCALE_DIRECTIONS).sort()).toEqual([...routing.locales].sort());
  });
});

describe("owner content per locale", () => {
  it("returns the Arabic address and hours, with the same language-neutral channels", () => {
    const arabic = getContactDetails("ar");
    expect(arabic.address).toBe("جليم، الإسكندرية، مصر");
    expect(arabic.workingHours).toBe("كل يوم ما عدا الجمعة، من 9:00 صباحًا حتى 7:00 مساءً");
    expect(arabic.email).toBe(OWNER_CONTENT.contact.email);
    expect(arabic.phone).toBe(OWNER_CONTENT.contact.phone);
    expect(getContactDetails("en").address).toBe("Gleem, Alexandria, Egypt");
  });

  it("gives each locale its own payment terms and case studies", () => {
    expect(getLocalizedOwnerContent("ar").paymentTerms).toContain("الشيفرة المصدرية");
    expect(getLocalizedOwnerContent("en").paymentTerms).toContain("source code");
    expect(getLocalizedOwnerContent("ar").caseStudies[0].clientType).toBe("[نوع العميل]");
  });

  it("builds Arabic contact lines that keep email and phone left-to-right", () => {
    const lines = buildContactLines(getContactDetails("ar"));
    expect(lines.map((line) => line.ltr)).toEqual([true, false, false]);
    expect(lines[1].text).toBe("جليم، الإسكندرية، مصر");
  });
});
