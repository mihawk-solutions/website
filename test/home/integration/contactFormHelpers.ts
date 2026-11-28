import { screen } from "@testing-library/react";
import type { UserEvent } from "@testing-library/user-event";
import { MESSAGES } from "./intl";

/** Opens the project-type panel (if closed) and ticks the given options. */
export async function chooseTypes(user: UserEvent, ...labels: string[]) {
  const trigger = screen.getByLabelText("Project type");
  if (trigger.getAttribute("aria-expanded") !== "true") await user.click(trigger);
  for (const label of labels) await user.click(screen.getByRole("checkbox", { name: label }));
}

/** Fills every field with valid data; project types = SaaS platform. */
export async function fillValid(user: UserEvent) {
  await user.type(screen.getByLabelText("Name"), "Mina Louis");
  await user.type(screen.getByLabelText("Email"), "mina@example.com");
  await chooseTypes(user, "SaaS platform");
  await user.type(screen.getByLabelText("Tell us more"), "We want a SaaS platform for three shops.");
}

export const submit = (user: UserEvent) => user.click(screen.getByRole("button", { name: MESSAGES.en.contact.submit }));
