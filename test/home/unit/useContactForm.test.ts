import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useContactForm } from "@/features/home/hooks/useContactForm";
import type { ContactResponse } from "@/Types";
import { fill, fillValid, ok, submitEvent } from "./contactFormHelpers";

describe("useContactForm", () => {
  it("starts idle with nothing selected", () => {
    const { result } = renderHook(() => useContactForm(ok));
    expect(result.current.status).toBe("idle");
    expect(result.current.isSubmitting).toBe(false);
    expect(result.current.values).toEqual({ name: "", email: "", projectTypes: [], message: "" });
  });

  it("blocks submission and reports every invalid field", async () => {
    const onSubmit = vi.fn(ok);
    const { result } = renderHook(() => useContactForm(onSubmit));
    const event = submitEvent();

    await act(() => result.current.handleSubmit(event));

    expect(event.preventDefault).toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
    expect(result.current.errors).toEqual({
      name: "nameRequired",
      email: "emailRequired",
      projectTypes: "projectTypesRequired",
      message: "messageRequired",
    });
    expect(result.current.status).toBe("idle");
  });

  it("focuses the first invalid field", async () => {
    const form = document.createElement("form");
    const name = document.createElement("input");
    name.name = "name";
    form.append(name);
    document.body.append(form);
    const { result } = renderHook(() => useContactForm(ok));

    await act(() => result.current.handleSubmit(submitEvent(form)));

    expect(document.activeElement).toBe(name);
    form.remove();
  });

  it("submits a trimmed payload, then shows success and resets the form", async () => {
    const onSubmit = vi.fn(ok);
    const { result } = renderHook(() => useContactForm(onSubmit));
    fillValid(result);

    await act(() => result.current.handleSubmit(submitEvent()));

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Mina Louis",
      email: "mina@example.com",
      projectTypes: ["web"],
      message: "We need a booking platform for our clinic.",
    });
    expect(result.current.status).toBe("success");
    expect(result.current.values).toEqual({ name: "", email: "", projectTypes: [], message: "" });
  });

  it("shows the error state and keeps the typed values when the handler rejects", async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error("down"));
    const { result } = renderHook(() => useContactForm(onSubmit));
    fillValid(result);

    await act(() => result.current.handleSubmit(submitEvent()));

    expect(result.current.status).toBe("error");
    expect(result.current.values.email).toBe("mina@example.com");
    expect(result.current.values.projectTypes).toEqual(["web"]);
  });

  it("treats success: false as an error", async () => {
    const { result } = renderHook(() => useContactForm(async () => ({ success: false })));
    fillValid(result);

    await act(() => result.current.handleSubmit(submitEvent()));

    expect(result.current.status).toBe("error");
  });

  it("ignores a second submit while one is in flight", async () => {
    let resolve: (value: ContactResponse) => void = () => {};
    const onSubmit = vi.fn(() => new Promise<ContactResponse>((r) => (resolve = r)));
    const { result } = renderHook(() => useContactForm(onSubmit));
    fillValid(result);

    await act(async () => {
      void result.current.handleSubmit(submitEvent());
    });
    expect(result.current.status).toBe("submitting");
    expect(result.current.isSubmitting).toBe(true);

    await act(() => result.current.handleSubmit(submitEvent()));
    expect(onSubmit).toHaveBeenCalledTimes(1);

    await act(async () => resolve({ success: true }));
    expect(result.current.status).toBe("success");
  });

  it("clears a field error as soon as the visitor edits that field", async () => {
    const { result } = renderHook(() => useContactForm(ok));
    await act(() => result.current.handleSubmit(submitEvent()));
    expect(result.current.errors.name).toBeDefined();

    fill(result, { name: "M" });

    expect(result.current.errors.name).toBeUndefined();
    expect(result.current.errors.email).toBeDefined();
  });

  it("validates on blur only after something was typed", () => {
    const { result } = renderHook(() => useContactForm(ok));

    act(() => result.current.handleBlur("email")());
    expect(result.current.errors.email).toBeUndefined();

    fill(result, { email: "nope" });
    act(() => result.current.handleBlur("email")());
    expect(result.current.errors.email).toBe("emailInvalid");
  });
});
