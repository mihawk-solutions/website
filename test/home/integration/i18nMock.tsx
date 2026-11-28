import { vi } from "vitest";
import { MockLink } from "./helpers";

/** Spy for the locale switch: `router.replace(pathname, { locale, scroll })`. */
export const routerReplace = vi.fn();

/**
 * Per-file mock of `@/services/i18n` (the locale-aware navigation helpers):
 * `vi.mock("@/services/i18n", async () => (await import("./i18nMock")).i18nMock);`
 */
export const i18nMock = {
  Link: MockLink,
  useRouter: () => ({ replace: routerReplace }),
  /** next-intl's usePathname returns the path without the locale prefix. */
  usePathname: () => "/",
};
