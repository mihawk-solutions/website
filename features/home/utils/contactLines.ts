import type { ContactDetails, ContactLineItem } from "../types";
import { isPlaceholder } from "./placeholder";
import { normalizePhone } from "./phone";
import { EMAIL_PATTERN } from "./validation";

/**
 * Turns the owner's contact details into list lines. Links are only added for real, valid values.
 * Email and phone are flagged `ltr` so they stay left-to-right inside right-to-left pages.
 * The phone line is left out while no phone number is set.
 */
export function buildContactLines(details: ContactDetails): ContactLineItem[] {
  const phoneDigits = normalizePhone(details.phone);
  const emailOk = !isPlaceholder(details.email) && EMAIL_PATTERN.test(details.email);

  const phoneLine: ContactLineItem[] = details.phone.trim()
    ? [{ id: "phone", text: details.phone, href: phoneDigits ? `tel:+${phoneDigits}` : null, ltr: true }]
    : [];

  return [
    { id: "email", text: details.email, href: emailOk ? `mailto:${details.email}` : null, ltr: true },
    ...phoneLine,
    { id: "address", text: details.address, href: null, ltr: false },
    { id: "hours", text: details.workingHours, href: null, ltr: false },
  ];
}
