import { SITE } from "@/config/site";
import type { ContactRequest, ContactResponse } from "@/Types";

const REQUEST_TIMEOUT_MS = 15_000;

/**
 * Default submit handler for the contact form. It POSTs JSON to SITE.contactEndpoint: the built-in
 * /api/contact route (which emails the owner through Resend) unless NEXT_PUBLIC_CONTACT_ENDPOINT
 * points elsewhere. It rejects when the endpoint is empty or the server answers with an error, so
 * the UI shows the error state instead of a false "sent" confirmation. Pass a different handler to
 * `useContactForm` to swap the transport.
 */
export async function submitContactRequest(payload: ContactRequest): Promise<ContactResponse> {
  if (!SITE.contactEndpoint) {
    throw new Error("Contact endpoint is not configured");
  }

  const response = await fetch(SITE.contactEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  const data = (await response.json()) as ContactResponse;
  if (!response.ok || !data.success) {
    throw new Error(data.message ?? `Contact request failed with status ${response.status}`);
  }
  return data;
}
