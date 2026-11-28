import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Faq } from "@/features/home/components/faq/Faq";
import { OWNER_CONTENT } from "@/features/home/data/owner-content";
import { render } from "./intl";

describe("FAQ (07)", () => {
  it("renders five collapsed native disclosure items", () => {
    const { container } = render(<Faq />);

    const items = container.querySelectorAll("details");
    expect(items).toHaveLength(5);
    expect([...items].every((item) => !item.open)).toBe(true);
    expect(container.querySelectorAll("details > summary")).toHaveLength(5);
    expect(screen.getByRole("heading", { level: 2, name: "Questions, answered." })).toBeInTheDocument();
  });

  it("expands and collapses an item from its summary", async () => {
    const user = userEvent.setup();
    const { container } = render(<Faq />);
    const summary = screen.getByText("Who owns the source code?");
    const details = container.querySelectorAll("details")[1];

    await user.click(summary);
    expect(details.open).toBe(true);
    expect(screen.getByText(/code and documentation are handed over to you/)).toBeVisible();

    await user.click(summary);
    expect(details.open).toBe(false);
  });

  it("keeps the toggle indicator decorative", () => {
    const { container } = render(<Faq />);
    const indicators = container.querySelectorAll("summary > span");
    expect(indicators).toHaveLength(5);
    expect([...indicators].every((node) => node.getAttribute("aria-hidden") === "true")).toBe(true);
  });

  it("explains the custom-application payment options in the last question", () => {
    const { paymentTerms } = OWNER_CONTENT.localized.en;
    render(<Faq />);
    expect(screen.getByText("How do payments work?")).toBeInTheDocument();
    expect(screen.getByText(paymentTerms)).toBeInTheDocument();
    expect(paymentTerms).toMatch(/upfront payment/);
    expect(paymentTerms).toMatch(/full balance at launch and delivery/);
    expect(paymentTerms).toMatch(/source code is handed over after the final installment/);
  });
});
