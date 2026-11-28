import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ContactForm } from "@/features/home/components/contact/ContactForm";

import { chooseTypes, submit } from "./contactFormHelpers";
import { MESSAGES, render } from "./intl";

const validation = MESSAGES.en.validation;
const trigger = () => screen.getByLabelText("Project type");
const chips = () => screen.queryByRole("list", { name: "Selected project types" });
const chipLabels = () =>
  within(chips() as HTMLElement)
    .getAllByRole("listitem")
    .map((chip) => chip.textContent);

describe("ContactForm — project type multi-select", () => {
  it("opens a panel with the five options, all unchecked", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();

    await user.click(trigger());

    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    const boxes = screen.getAllByRole("checkbox");
    expect(boxes.map((box) => box.closest("label")?.textContent)).toEqual([
      "Web application",
      "Mobile app",
      "Desktop application",
      "SaaS platform",
      "Other",
    ]);
    expect(boxes.every((box) => !(box as HTMLInputElement).checked)).toBe(true);
  });

  it("shows what is selected as chips, in option order, and checks the matching boxes", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await chooseTypes(user, "SaaS platform", "Web application");

    expect(chipLabels()).toEqual(["Web application", "SaaS platform"]);
    expect(screen.getByRole("checkbox", { name: "Web application" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "SaaS platform" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Other" })).not.toBeChecked();
    expect(trigger()).toHaveTextContent("Add more");
  });

  it("removes a chip when its checkbox is unticked", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await chooseTypes(user, "Mobile app", "Other");

    await user.click(screen.getByRole("checkbox", { name: "Mobile app" }));

    await waitFor(() => expect(chipLabels()).toEqual(["Other"]));
  });

  it("removes a chip with its × button and returns focus to the field", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await chooseTypes(user, "Mobile app", "Other");

    await user.click(screen.getByRole("button", { name: "Remove Mobile app" }));

    await waitFor(() => expect(chipLabels()).toEqual(["Other"]));
    expect(screen.getByRole("checkbox", { name: "Mobile app" })).not.toBeChecked();
    expect(trigger()).toHaveFocus();

    await user.click(screen.getByRole("button", { name: "Remove Other" }));
    await waitFor(() => expect(chips()).not.toBeInTheDocument());
    expect(trigger()).toHaveTextContent("Select one or more");
  });

  it("closes with Escape (focus back on the field) and on an outside click", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);
    await user.click(trigger());

    await user.keyboard("{Escape}");
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(trigger()).toHaveFocus();

    await user.click(trigger());
    await user.click(document.body);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    await waitFor(() => expect(screen.queryByRole("checkbox")).not.toBeInTheDocument());
  });

  it("shows the required error until a type is chosen", async () => {
    const user = userEvent.setup();
    render(<ContactForm />);

    await submit(user);

    const error = screen.getByText(validation.projectTypesRequired);
    expect(trigger()).toHaveAttribute("aria-describedby", error.id);

    await chooseTypes(user, "Desktop application");
    expect(screen.queryByText(validation.projectTypesRequired)).not.toBeInTheDocument();
  });
});
