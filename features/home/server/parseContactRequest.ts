import type { ContactProjectType, ContactRequest } from "@/Types";
import { PROJECT_TYPE_VALUES } from "../data/contact";
import { normalizeContactValues, validateContactForm } from "../utils/validation";

const MAX_PROJECT_TYPES = 10;

/**
 * Turns an untrusted JSON body into a ContactRequest, or null when it is not valid. It checks the
 * shape (strings only, a list of strings), trims and de-duplicates, then applies the same rules the
 * form uses in the browser — the browser is never trusted. Valid project types are returned in
 * option order, whatever order they arrived in.
 */
export function parseContactRequest(body: unknown): ContactRequest | null {
  if (typeof body !== "object" || body === null) return null;

  const { name, email, projectTypes, message } = body as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") return null;
  if (!Array.isArray(projectTypes) || projectTypes.length > MAX_PROJECT_TYPES) return null;
  if (!projectTypes.every((type) => typeof type === "string")) return null;

  const unique = [...new Set(projectTypes)] as ContactProjectType[];
  const values = normalizeContactValues({ name, email, message, projectTypes: unique });
  if (Object.keys(validateContactForm(values)).length > 0) return null;

  return { ...values, projectTypes: PROJECT_TYPE_VALUES.filter((type) => unique.includes(type)) };
}
