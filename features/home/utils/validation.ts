import { FORM_LIMITS, PROJECT_TYPE_VALUES } from "../data/contact";
import type {
  ContactField,
  ContactFormErrors,
  ContactFormValues,
  ValidationMessageKey,
} from "../types";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const CONTACT_FIELDS: ContactField[] = ["name", "email", "projectTypes", "message"];

/** Rules return the key of a `validation` message (translated by the UI), never display text. */
type FieldRule = (values: ContactFormValues) => ValidationMessageKey | undefined;

const RULES: Record<ContactField, FieldRule> = {
  name: ({ name }) => {
    const value = name.trim();
    if (!value) return "nameRequired";
    if (value.length < FORM_LIMITS.nameMin) return "nameShort";
    if (value.length > FORM_LIMITS.nameMax) return "nameLong";
    return undefined;
  },
  email: ({ email }) => {
    const value = email.trim();
    if (!value) return "emailRequired";
    return EMAIL_PATTERN.test(value) ? undefined : "emailInvalid";
  },
  projectTypes: ({ projectTypes }) => {
    const allKnown = projectTypes.every((type) => PROJECT_TYPE_VALUES.includes(type));
    return projectTypes.length > 0 && allKnown ? undefined : "projectTypesRequired";
  },
  message: ({ message }) => {
    const value = message.trim();
    if (!value) return "messageRequired";
    if (value.length < FORM_LIMITS.messageMin) return "messageShort";
    if (value.length > FORM_LIMITS.messageMax) return "messageLong";
    return undefined;
  },
};

export function validateContactField(
  field: ContactField,
  values: ContactFormValues,
): ValidationMessageKey | undefined {
  return RULES[field](values);
}

/** Returns an error key per invalid field; an empty object means the form is valid. */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  for (const field of CONTACT_FIELDS) {
    const key = validateContactField(field, values);
    if (key) errors[field] = key;
  }
  return errors;
}

/** Trims free-text fields before the payload leaves the browser. */
export function normalizeContactValues(values: ContactFormValues): ContactFormValues {
  return {
    ...values,
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };
}
