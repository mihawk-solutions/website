import type { ContactProjectType, ContactRequest, ContactResponse } from "@/Types";

/** Language-neutral contact channels (email, phone/WhatsApp). */
export interface ContactChannels {
  email: string;
  phone: string;
}

export interface ContactDetails extends ContactChannels {
  address: string;
  workingHours: string;
}

export interface ContactLineItem {
  id: string;
  text: string;
  href: string | null;
  /** Keep left-to-right inside right-to-left pages (emails, phone numbers). */
  ltr: boolean;
}

export interface ProjectTypeOption {
  value: ContactProjectType;
  label: string;
}

export type ContactField = keyof ContactRequest;
/** The fields edited as plain text (everything except the project-type multi-select). */
export type ContactTextField = Exclude<ContactField, "projectTypes">;
export type ContactFormValues = ContactRequest;
/** Keys of the `validation` messages; the UI translates them. */
export type ValidationMessageKey =
  | "nameRequired"
  | "nameShort"
  | "nameLong"
  | "emailRequired"
  | "emailInvalid"
  | "projectTypesRequired"
  | "messageRequired"
  | "messageShort"
  | "messageLong";
export type ContactFormErrors = Partial<Record<ContactField, ValidationMessageKey>>;
export type ContactFormStatus = "idle" | "submitting" | "success" | "error";
export type ContactSubmitHandler = (payload: ContactRequest) => Promise<ContactResponse>;
