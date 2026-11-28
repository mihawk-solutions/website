"use client";

import { createItemContext } from "@/lib/createItemContext";
import type { FormFieldMeta } from "./types";

const formFieldContext = createItemContext<FormFieldMeta>("FormField");

/** Shares the field's id, name and error with whichever control it wraps. */
export const FormFieldProvider = formFieldContext.ItemProvider;
export const useFormFieldMeta = formFieldContext.useItem;

/** id/name plus the aria attributes every native control of a field needs. */
export function useControlProps() {
  const { id, name, error, errorId } = useFormFieldMeta();
  return {
    id,
    name,
    "aria-required": true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  } as const;
}
