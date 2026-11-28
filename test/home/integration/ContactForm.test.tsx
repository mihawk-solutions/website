import { act, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "@/features/home/components/contact/ContactForm";

import type { ContactResponse } from "@/Types";
import { chooseTypes, fillValid, submit } from "./contactFormHelpers";
import { MESSAGES, render } from "./intl";

const copy = MESSAGES.en.contact;
const validation = MESSAGES.en.validation;
const ok = async (): Promise<ContactResponse> => ({ success: true });

describe("ContactForm", () => {
  it("renders labelled controls, with the project type as an empty multi-select", () => {
    render(<ContactForm onSubmit={ok} />);

    expect(screen.getByLabelText("Name")).toHaveAttribute("type", "text");
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Tell us more").tagName).toBe("TEXTAREA");
    for (const label of ["Name", "Email", "Tell us more"]) {
      expect(screen.getByLabelText(label)).toBeRequired();
    }

    const trigger = screen.getByLabelText("Project type");
    expect(trigger).toHaveTextContent("Select one or more");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("list", { name: "Selected project types" })).not.toBeInTheDocument();
  });

  it("shows validation errors, marks fields invalid and focuses the first one", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(ok);
    render(<ContactForm onSubmit={onSubmit} />);

    await submit(user);

    const name = screen.getByLabelText("Name");
    expect(screen.getByText(validation.nameRequired)).toBeInTheDocument();
    expect(screen.getByText(validation.emailRequired)).toBeInTheDocument();
    expect(screen.getByText(validation.projectTypesRequired)).toBeInTheDocument();
    expect(screen.getByText(validation.messageRequired)).toBeInTheDocument();
    expect(name).toHaveAttribute("aria-invalid", "true");
    expect(name.getAttribute("aria-describedby")).toBe(screen.getByText(validation.nameRequired).id);
    expect(name).toHaveFocus();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("rejects a malformed email", async () => {
    const user = userEvent.setup();
    render(<ContactForm onSubmit={ok} />);
    await fillValid(user);
    await user.clear(screen.getByLabelText("Email"));
    await user.type(screen.getByLabelText("Email"), "not-an-email");

    await submit(user);

    expect(screen.getByText(validation.emailInvalid)).toBeInTheDocument();
  });

  it("sends every selected type, announces success and resets the form", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn(ok);
    render(<ContactForm onSubmit={onSubmit} />);
    await fillValid(user);
    await chooseTypes(user, "Desktop application");

    await submit(user);

    expect(onSubmit).toHaveBeenCalledWith({
      name: "Mina Louis",
      email: "mina@example.com",
      projectTypes: ["desktop", "saas"],
      message: "We want a SaaS platform for three shops.",
    });
    expect(await screen.findByText(copy.success)).toBeInTheDocument();
    expect(screen.getByLabelText("Name")).toHaveValue("");
    await waitFor(() =>
      expect(screen.queryByRole("list", { name: "Selected project types" })).not.toBeInTheDocument(),
    );
  });

  it("shows the error state and keeps the input (and chips) when sending fails", async () => {
    const user = userEvent.setup();
    render(<ContactForm onSubmit={vi.fn().mockRejectedValue(new Error("down"))} />);
    await fillValid(user);

    await submit(user);

    expect(await screen.findByRole("alert")).toHaveTextContent(copy.error);
    expect(screen.getByLabelText("Name")).toHaveValue("Mina Louis");
    expect(screen.getByRole("list", { name: "Selected project types" })).toHaveTextContent("SaaS platform");
  });

  it("disables the whole form and shows 'Sending…' while the request is in flight", async () => {
    const user = userEvent.setup();
    let finish: (value: ContactResponse) => void = () => {};
    render(<ContactForm onSubmit={() => new Promise<ContactResponse>((resolve) => (finish = resolve))} />);
    await fillValid(user);

    await submit(user);

    expect(screen.getByRole("button", { name: copy.submitting })).toBeDisabled();
    expect(screen.getByLabelText("Name")).toBeDisabled();
    expect(screen.getByLabelText("Project type")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Remove SaaS platform" })).toBeDisabled();

    await act(async () => finish({ success: true }));
    expect(await screen.findByText(copy.success)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: copy.submit })).toBeEnabled();
  });
});
