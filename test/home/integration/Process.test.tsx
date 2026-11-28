import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Engagement } from "@/features/home/components/engagement/Engagement";
import { Process } from "@/features/home/components/process/Process";
import { render } from "./intl";

describe("Process (05)", () => {
  it("renders four ordered steps with connecting lines on all but the last", () => {
    const { container } = render(<Process />);

    const list = screen.getByRole("list");
    expect(list.tagName).toBe("OL");
    const steps = within(list).getAllByRole("listitem");
    expect(steps.map((step) => step.querySelector("span")?.textContent)).toEqual(["01", "02", "03", "04"]);
    expect(within(steps[3]).getByRole("heading", { name: "Deploy & support" })).toBeInTheDocument();

    expect(container.querySelectorAll("[aria-hidden='true']")).toHaveLength(3);
    expect(steps[3].querySelector("[aria-hidden='true']")).toBeNull();
    expect(steps[3].querySelector("span")).toHaveClass("bg-gold");
  });
});

describe("Engagement (06)", () => {
  it("renders three plans and gives only 'Monthly care' the gold border", () => {
    render(<Engagement />);

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(items.map((item) => item.querySelector("h3")?.textContent)).toEqual([
      "Custom build",
      "Monthly care",
      "Subscription",
    ]);
    expect(items.map((item) => item.classList.contains("border-gold"))).toEqual([false, true, false]);
  });
});
