import { defineRouting } from "next-intl/routing";

/** Locale-prefixed routes: /en and /ar. Add a locale here (plus its messages folder) to ship a new language. */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  localePrefix: "always",
});

export type LocaleCode = (typeof routing.locales)[number];

export const LOCALE_DIRECTIONS: Record<LocaleCode, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};

export const localeDirection = (locale: LocaleCode): "ltr" | "rtl" => LOCALE_DIRECTIONS[locale];
