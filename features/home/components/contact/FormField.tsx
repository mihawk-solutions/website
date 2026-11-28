"use client";

import { useId } from "react";
import { cn } from "@/lib/cn";
import { FormFieldProvider, useControlProps } from "./form-field-context";
import type {
  FormFieldMeta,
  FormFieldRootProps,
  FormInputProps,
  FormSelectProps,
  FormTextAreaProps,
} from "./types";

const CONTROL_STYLES =
  "w-full rounded-[10px] border border-line-strong bg-paper p-[13px] font-normal text-navy aria-[invalid=true]:border-danger";

/** Labelled field: wires the label, error message and aria attributes for whichever control it wraps. */
function Root({ field, label, error, span = "half", children }: FormFieldRootProps) {
  const id = useId();
  const meta: FormFieldMeta = {
    id: `${id}-${field}`,
    name: field,
    errorId: `${id}-${field}-error`,
    error,
  };

  return (
    <FormFieldProvider item={meta}>
      <div className={cn("flex flex-col gap-1.5", span === "full" && "col-span-full")}>
        <label htmlFor={meta.id} className="text-sm font-bold">
          {label}
        </label>
        {children}
        {error && (
          <p id={meta.errorId} className="fade-in text-[13px] font-medium text-danger">
            {error}
          </p>
        )}
      </div>
    </FormFieldProvider>
  );
}

function Input({ type, autoComplete, value, onChange, onBlur }: FormInputProps) {
  const control = useControlProps();
  return (
    <input
      {...control}
      type={type}
      autoComplete={autoComplete}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={CONTROL_STYLES}
    />
  );
}

function Select({ value, options, onChange, onBlur }: FormSelectProps) {
  const control = useControlProps();
  return (
    <select {...control} value={value} onChange={onChange} onBlur={onBlur} className={CONTROL_STYLES}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

function TextArea({ value, onChange, onBlur }: FormTextAreaProps) {
  const control = useControlProps();
  return (
    <textarea
      {...control}
      rows={4}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      className={cn(CONTROL_STYLES, "resize-y")}
    />
  );
}

export const FormField = { Root, Input, Select, TextArea };
