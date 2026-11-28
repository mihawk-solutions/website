"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { useContactForm } from "../../hooks/useContactForm";
import { useProjectTypes, useValidationMessage } from "../../hooks/useLayoutContent";
import { FormField } from "./FormField";
import { FormStatus } from "./FormStatus";
import { MultiSelect } from "./MultiSelect";
import type { ContactFormProps } from "./types";

/** Contact form. `onSubmit` is the extension point for the real API call (see hooks/useContactForm.ts). */
export function ContactForm({ onSubmit }: ContactFormProps) {
  const t = useTranslations("contact");
  const projectTypes = useProjectTypes();
  const message = useValidationMessage();
  const { values, errors, status, isSubmitting, handleChange, handleBlur, toggleProjectType, handleSubmit } =
    useContactForm(onSubmit);

  return (
    <form
      noValidate
      aria-label={t("formLabel")}
      onSubmit={handleSubmit}
      className="relative min-w-0 flex-[1_1_440px] rounded-[18px] bg-ivory p-7"
    >
      <fieldset disabled={isSubmitting} className="auto-grid m-0 min-w-0 gap-4 border-0 p-0 [--min:190px]">
        <FormField.Root field="name" label={t("labels.name")} error={message(errors.name)}>
          <FormField.Input
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange("name")}
            onBlur={handleBlur("name")}
          />
        </FormField.Root>
        <FormField.Root field="email" label={t("labels.email")} error={message(errors.email)}>
          <FormField.Input
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
          />
        </FormField.Root>
        <FormField.Root
          field="projectTypes"
          label={t("labels.projectTypes")}
          error={message(errors.projectTypes)}
          span="full"
        >
          <MultiSelect options={projectTypes} value={values.projectTypes} onToggle={toggleProjectType} />
        </FormField.Root>
        <FormField.Root field="message" label={t("labels.message")} error={message(errors.message)} span="full">
          <FormField.TextArea
            value={values.message}
            onChange={handleChange("message")}
            onBlur={handleBlur("message")}
          />
        </FormField.Root>
        <FormStatus status={status} />
        <div className="col-span-full grid">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Spinner />}
            {isSubmitting ? t("submitting") : t("submit")}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
