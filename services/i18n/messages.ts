import type { LocaleCode } from "./routing";

/**
 * One JSON file per namespace under messages/<locale>/ (keeps every file small).
 * The namespace is the top-level key used with `useTranslations("<namespace>")`.
 */
export const MESSAGE_NAMESPACES = [
  "metadata",
  "header",
  "hero",
  "sections",
  "services",
  "why",
  "products",
  "work",
  "process",
  "engagement",
  "faq",
  "contact",
  "validation",
  "footer",
  "notFound",
] as const;

export async function loadMessages(locale: LocaleCode) {
  const entries = await Promise.all(
    MESSAGE_NAMESPACES.map(
      async (namespace) =>
        [namespace, (await import(`../../messages/${locale}/${namespace}.json`)).default] as const,
    ),
  );
  return Object.fromEntries(entries);
}
