import { notFound } from "next/navigation";
import * as rootParams from "next/root-params";
import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { loadMessages } from "./messages";
import { routing } from "./routing";

/**
 * Resolves the locale from the `[locale]` root param (Next.js 16 root params, so no
 * `setRequestLocale` is needed) and loads that locale's messages. Unknown locales render a 404.
 */
export default getRequestConfig(async ({ locale }) => {
  const candidate = locale ?? (await rootParams.locale());
  if (!hasLocale(routing.locales, candidate)) notFound();

  return { locale: candidate, messages: await loadMessages(candidate) };
});
