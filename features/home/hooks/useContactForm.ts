import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { submitContactRequest } from "../api";
import type { ContactProjectType } from "@/Types";
import { PROJECT_TYPE_VALUES } from "../data/contact";
import type {
  ContactFormErrors,
  ContactFormStatus,
  ContactFormValues,
  ContactSubmitHandler,
  ContactTextField,
} from "../types";
import {
  CONTACT_FIELDS,
  normalizeContactValues,
  validateContactField,
  validateContactForm,
} from "../utils/validation";

const INITIAL_VALUES: ContactFormValues = {
  name: "",
  email: "",
  projectTypes: [],
  message: "",
};

/**
 * Contact form state: values, per-field validation, and submission status.
 * `onSubmit` is the extension point — it defaults to the endpoint call in ../api.ts.
 */
export function useContactForm(onSubmit: ContactSubmitHandler = submitContactRequest) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactFormStatus>("idle");

  const handleChange =
    (field: ContactTextField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      setStatus((current) => (current === "submitting" ? current : "idle"));
    };

  /** Adds or removes a project type. The selection is kept in option order. */
  const toggleProjectType = (type: ContactProjectType) => {
    setValues((current) => {
      const next = current.projectTypes.includes(type)
        ? current.projectTypes.filter((selected) => selected !== type)
        : [...current.projectTypes, type];
      return {
        ...current,
        projectTypes: PROJECT_TYPE_VALUES.filter((value) => next.includes(value)),
      };
    });
    setErrors((current) => ({ ...current, projectTypes: undefined }));
    setStatus((current) => (current === "submitting" ? current : "idle"));
  };

  /** Validates a field when it loses focus, but only once the visitor has typed something. */
  const handleBlur = (field: ContactTextField) => () => {
    if (values[field].trim() === "") return;
    setErrors((current) => ({ ...current, [field]: validateContactField(field, values) }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);

    const firstInvalid = CONTACT_FIELDS.find((field) => nextErrors[field]);
    if (firstInvalid) {
      setStatus("idle");
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const response = await onSubmit(normalizeContactValues(values));
      if (!response.success) throw new Error(response.message);
      setValues(INITIAL_VALUES);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return {
    values,
    errors,
    status,
    isSubmitting: status === "submitting",
    handleChange,
    handleBlur,
    toggleProjectType,
    handleSubmit,
  };
}
