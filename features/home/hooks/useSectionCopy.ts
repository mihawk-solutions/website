import { useTranslations } from "next-intl";
import type { SectionCopy, SectionKey } from "../types";

/** Label, title and the optional accent/description of a section, from `sections.<key>` messages. */
export function useSectionCopy(key: Exclude<SectionKey, "contact">): SectionCopy {
  const t = useTranslations("sections");

  return {
    label: t(`${key}.label`),
    title: t(`${key}.title`),
    ...(t.has(`${key}.accent`) ? { accent: t(`${key}.accent`) } : {}),
    ...(t.has(`${key}.description`) ? { description: t(`${key}.description`) } : {}),
  };
}
