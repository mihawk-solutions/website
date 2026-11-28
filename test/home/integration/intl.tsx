import { render as renderWithTestingLibrary } from "@testing-library/react";
import { MotionGlobalConfig } from "motion/react";
import { NextIntlClientProvider } from "next-intl";
import type { ReactElement } from "react";
import type { IntlProviderProps } from "./types";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { loadMessages } from "@/services/i18n/messages";
import type { LocaleCode } from "@/services/i18n/routing";

/** Motion jumps straight to the end state in tests; elements that animate out still leave a frame later. */
MotionGlobalConfig.skipAnimations = true;

/** The real messages of every shipped locale, so tests can assert exact English and Arabic strings. */
export const MESSAGES = {
  en: await loadMessages("en"),
  ar: await loadMessages("ar"),
};

function providerFor(locale: LocaleCode) {
  return function IntlProvider({ children }: IntlProviderProps) {
    return (
      <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]}>
        <MotionProvider>{children}</MotionProvider>
      </NextIntlClientProvider>
    );
  };
}

/** `render` wrapped in the real NextIntlClientProvider (English unless a locale is given). */
export function render(ui: ReactElement, locale: LocaleCode = "en") {
  return renderWithTestingLibrary(ui, { wrapper: providerFor(locale) });
}
