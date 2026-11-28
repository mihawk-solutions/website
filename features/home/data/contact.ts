import type { ContactProjectType } from "@/Types";

/** Option labels come from messages: `contact.projectTypes.options.<value>`. */
export const PROJECT_TYPE_VALUES: ContactProjectType[] = ["web", "mobile", "desktop", "saas", "other"];

/** Also passed to the validation messages as `{nameMin}` etc. */
export const FORM_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  messageMin: 10,
  messageMax: 2000,
} as const;
