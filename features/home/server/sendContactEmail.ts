import { Resend } from "resend";
import type { ContactRequest } from "@/Types";
import { buildContactEmail } from "./buildContactEmail";
import type { MailConfig } from "./types";

/**
 * Sends the contact message through Resend. Throws when Resend rejects it; the error text only
 * carries Resend's error name and status (never the visitor's message), so it is safe to log.
 */
export async function sendContactEmail(config: MailConfig, request: ContactRequest): Promise<void> {
  const resend = new Resend(config.apiKey);
  const { subject, text, replyTo } = buildContactEmail(request);

  const { error } = await resend.emails.send({ from: config.from, to: config.to, subject, text, replyTo });
  if (error) {
    throw new Error(`Resend rejected the message: ${error.name} (status ${error.statusCode ?? "n/a"})`);
  }
}
