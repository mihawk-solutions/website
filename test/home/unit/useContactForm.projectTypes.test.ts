import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useContactForm } from "@/features/home/hooks/useContactForm";
import { fill, ok, selectTypes, submitEvent, VALID } from "./contactFormHelpers";

describe("useContactForm — project types (multiple selection)", () => {
  it("adds a type, then removes it when toggled again", () => {
    const { result } = renderHook(() => useContactForm(ok));

    selectTypes(result, "mobile");
    expect(result.current.values.projectTypes).toEqual(["mobile"]);

    selectTypes(result, "mobile");
    expect(result.current.values.projectTypes).toEqual([]);
  });

  it("allows several types and keeps them in option order, whatever the click order", () => {
    const { result } = renderHook(() => useContactForm(ok));

    selectTypes(result, "other", "web", "saas");

    expect(result.current.values.projectTypes).toEqual(["web", "saas", "other"]);
  });

  it("requires at least one type and shows the message when none is selected", async () => {
    const onSubmit = vi.fn(ok);
    const { result } = renderHook(() => useContactForm(onSubmit));
    fill(result, VALID);

    await act(() => result.current.handleSubmit(submitEvent()));

    expect(result.current.errors).toEqual({ projectTypes: "projectTypesRequired" });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("clears the project-type error once a type is chosen", async () => {
    const { result } = renderHook(() => useContactForm(ok));
    await act(() => result.current.handleSubmit(submitEvent()));
    expect(result.current.errors.projectTypes).toBeDefined();

    selectTypes(result, "desktop");

    expect(result.current.errors.projectTypes).toBeUndefined();
  });

  it("sends every selected type in the payload", async () => {
    const onSubmit = vi.fn(ok);
    const { result } = renderHook(() => useContactForm(onSubmit));
    fill(result, VALID);
    selectTypes(result, "saas", "desktop");

    await act(() => result.current.handleSubmit(submitEvent()));

    expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ projectTypes: ["desktop", "saas"] }));
  });
});
