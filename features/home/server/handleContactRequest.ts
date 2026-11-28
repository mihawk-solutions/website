import type { ContactResponse } from "@/Types";
import { getMailConfig } from "./mailConfig";
import { parseContactRequest } from "./parseContactRequest";
import { contactRateLimiter, getClientIp } from "./rateLimit";
import { sendContactEmail } from "./sendContactEmail";

/** The body is a handful of short fields; anything bigger is not a contact message. */
const MAX_BODY_CHARS = 10_000;

let warnedAboutMissingIp = false;

const respond = (status: number, body: ContactResponse) => Response.json(body, { status });
const fail = (status: number, message: string) => respond(status, { success: false, message });

/**
 * POST /api/contact. Order matters:
 * 1. size cap → 413   2. JSON → 400   3. shape + validation → 400   4. mail config → 500
 * 5. rate limit → 429 (only valid, would-be-sent requests count; skipped when the client IP is unknown)   6. send → 502 on failure   7. 200.
 */
export async function handleContactRequest(request: Request): Promise<Response> {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_BODY_CHARS) return fail(413, "Payload too large");

  const raw = await request.text();
  if (raw.length > MAX_BODY_CHARS) return fail(413, "Payload too large");

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return fail(400, "Invalid request");
  }

  const payload = parseContactRequest(body);
  if (!payload) return fail(400, "Invalid request");

  const config = getMailConfig();
  if (!config) {
    console.error("[contact] Mail is not configured: set RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL.");
    return fail(500, "Contact form unavailable");
  }

  const clientIp = getClientIp(request.headers);
  if (clientIp === null) {
    // Without a client address every visitor would share one bucket and five messages would lock
    // everyone out, so limiting is skipped (and the host should forward x-forwarded-for / x-real-ip).
    if (!warnedAboutMissingIp) {
      warnedAboutMissingIp = true;
      console.warn("[contact] No client IP header (x-forwarded-for / x-real-ip): rate limiting is skipped.");
    }
  } else if (!contactRateLimiter.check(clientIp)) {
    return fail(429, "Too many requests");
  }

  try {
    await sendContactEmail(config, payload);
  } catch (error) {
    console.error("[contact]", error instanceof Error ? error.message : "Sending failed");
    return fail(502, "Message could not be sent");
  }

  return respond(200, { success: true });
}
