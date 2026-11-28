import { useLocale, useTranslations } from "next-intl";
import { FORM_LIMITS, PROJECT_TYPE_VALUES } from "../data/contact";
import { VISIBLE_FOOTER_COLUMNS } from "../data/footer";
import { VISIBLE_NAV_LINKS } from "../data/header";
import type {
  CaseStudyItem,
  ContactLineItem,
  FooterColumnItem,
  LanguageCode,
  NavLinkItem,
  ProjectTypeOption,
  ValidationMessageKey,
} from "../types";
import { buildContactLines } from "../utils/contactLines";
import { getContactDetails, getLocalizedOwnerContent } from "../utils/ownerContent";

/** The numeric limits as strings, so ICU prints "2000" rather than a locale-formatted "2,000". */
const LIMIT_PARAMS = Object.fromEntries(Object.entries(FORM_LIMITS).map(([key, value]) => [key, String(value)]));

export function useNavLinks(): NavLinkItem[] {
  const t = useTranslations("header.nav");
  return VISIBLE_NAV_LINKS.map((link) => ({ ...link, label: t(link.id) }));
}

export function useFooterColumns(): FooterColumnItem[] {
  const t = useTranslations("footer.columns");
  return VISIBLE_FOOTER_COLUMNS.map((column) => ({
    ...column,
    title: t(`${column.id}.title`),
    links: column.links.map((link) => ({ ...link, label: t(`${column.id}.links.${link.id}`) })),
  }));
}

export function useCaseStudies(): CaseStudyItem[] {
  return getLocalizedOwnerContent(useLocale() as LanguageCode).caseStudies;
}

export function useContactLines(): ContactLineItem[] {
  return buildContactLines(getContactDetails(useLocale() as LanguageCode));
}

export function useProjectTypes(): ProjectTypeOption[] {
  const t = useTranslations("contact.projectTypes.options");
  return PROJECT_TYPE_VALUES.map((value) => ({ value, label: t(value) }));
}

/** Translates a validation error key (with the form limits as parameters). */
export function useValidationMessage(): (key?: ValidationMessageKey) => string | undefined {
  const t = useTranslations("validation");
  return (key) => (key ? t(key, LIMIT_PARAMS) : undefined);
}
