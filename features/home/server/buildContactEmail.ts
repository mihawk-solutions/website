import type { ContactRequest } from "@/Types";
import contactMessages from "@/messages/en/contact.json";
import type { ContactEmail } from "./types";

const MAX_SUBJECT_NAME = 60;

/** One line only: a name containing line breaks must never be able to add mail headers. */
const singleLine = (value: string) => value.replace(/\s+/g, " ").trim();

/**
 * The email the owner receives: plain text (nothing the visitor typed is ever rendered as HTML),
 * project types named with the English labels from messages/en/contact.json, and the visitor as Reply-To.
 */
export function buildContactEmail(request: ContactRequest): ContactEmail {
  const labels = contactMessages.projectTypes.options;
  const projectTypes = request.projectTypes.map((type) => labels[type]).join(", ");

  return {
    subject: `New project inquiry — ${singleLine(request.name).slice(0, MAX_SUBJECT_NAME)}`,
    text: [
      `Name: ${singleLine(request.name)}`,
      `Email: ${request.email}`,
      `Project type: ${projectTypes}`,
      "",
      "Message:",
      request.message,
      "",
      "— Sent from the Mihawk Solutions website contact form.",
    ].join("\n"),
    replyTo: request.email,
  };
}
