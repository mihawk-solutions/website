import type { ChangeEvent, FormEvent } from "react";
import { act } from "@testing-library/react";
import { vi } from "vitest";
import type { useContactForm } from "@/features/home/hooks/useContactForm";
import type { ContactTextField } from "@/features/home/types";
import type { ContactProjectType, ContactResponse } from "@/Types";

export interface Hook {
  current: ReturnType<typeof useContactForm>;
}

export const VALID = {
  name: "  Mina Louis ",
  email: "mina@example.com",
  message: "  We need a booking platform for our clinic.  ",
};

export const ok = async (): Promise<ContactResponse> => ({ success: true });

const changeEvent = (value: string) => ({ target: { value } }) as ChangeEvent<HTMLInputElement>;

export function submitEvent(form: HTMLFormElement = document.createElement("form")) {
  return { preventDefault: vi.fn(), currentTarget: form } as unknown as FormEvent<HTMLFormElement>;
}

/** Types into the text fields (name, email, message). */
export function fill(result: Hook, values: Record<string, string>) {
  for (const [field, value] of Object.entries(values)) {
    act(() => result.current.handleChange(field as ContactTextField)(changeEvent(value)));
  }
}

/** Toggles each project type once, as clicking the checkboxes would. */
export function selectTypes(result: Hook, ...types: ContactProjectType[]) {
  for (const type of types) act(() => result.current.toggleProjectType(type));
}

/** Fills the whole form with valid data and one project type. */
export function fillValid(result: Hook) {
  fill(result, VALID);
  selectTypes(result, "web");
}
