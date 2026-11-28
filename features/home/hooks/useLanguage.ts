import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/services/i18n";
import type { LanguageCode } from "../types";

/**
 * The EN | عربي switch. `active` is the current route locale; `select` navigates to the same page
 * in the other language (`/en/...` ⇄ `/ar/...`) without scrolling back to the top.
 */
export function useLanguage() {
  const active = useLocale() as LanguageCode;
  const router = useRouter();
  const pathname = usePathname();

  const select = (code: LanguageCode) => {
    if (code === active) return;
    router.replace(pathname, { locale: code, scroll: false });
  };

  return { active, select };
}
