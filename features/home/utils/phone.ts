import { isPlaceholder } from "./placeholder";

const MIN_DIGITS = 8;
const MAX_DIGITS = 15;

/**
 * Normalizes a phone number to international digits (no "+", spaces or leading "00"),
 * or returns null when it is empty, still a placeholder, or not a plausible number.
 */
export function normalizePhone(phone: string): string | null {
  if (isPlaceholder(phone)) return null;
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  return digits.length >= MIN_DIGITS && digits.length <= MAX_DIGITS ? digits : null;
}

/** WhatsApp click-to-chat URL built from the configured phone, or null while it is not configured. */
export function buildWhatsAppUrl(phone: string): string | null {
  const digits = normalizePhone(phone);
  return digits ? `https://wa.me/${digits}` : null;
}
