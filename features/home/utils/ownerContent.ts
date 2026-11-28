import { OWNER_CONTENT } from "../data/owner-content";
import type { ContactDetails, LanguageCode, OwnerLocalizedContent } from "../types";

/** The owner text for one language (address, hours, payment terms, case studies). */
export function getLocalizedOwnerContent(locale: LanguageCode): OwnerLocalizedContent {
  return OWNER_CONTENT.localized[locale];
}

/** Language-neutral channels merged with the localized address and hours. */
export function getContactDetails(locale: LanguageCode): ContactDetails {
  const { address, workingHours } = getLocalizedOwnerContent(locale);
  return { ...OWNER_CONTENT.contact, address, workingHours };
}
