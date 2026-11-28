import type { MailConfig } from "./types";

/**
 * Reads the mail settings when a request arrives (not at import time), so a missing variable is
 * reported per request. Returns null unless the key, the sender and at least one recipient are set.
 * These are server-only variables: never prefix them with NEXT_PUBLIC_.
 */
export function getMailConfig(): MailConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = (process.env.CONTACT_TO_EMAIL ?? "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);

  return apiKey && from && to.length > 0 ? { apiKey, from, to } : null;
}
