import { screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/features/home/components/hero/Hero";
import { render } from "./intl";

describe("Hero", () => {
  it("renders the single h1 with the gold 'precision.' word", () => {
    render(<Hero />);

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("We engineer software with a hawk’s precision.");
    expect(within(heading).getByText("precision.")).toHaveClass("text-gold");
  });

  it("shows only the consultation CTA while Selected Work is hidden", () => {
    render(<Hero />);

    expect(screen.getByRole("link", { name: "Book a free consultation →" })).toHaveAttribute("href", "#contact");
    expect(screen.queryByRole("link", { name: "See our work" })).not.toBeInTheDocument();
  });

  it("lists the five capability pills", () => {
    render(<Hero />);

    const pills = within(screen.getByRole("list", { name: "Capabilities" })).getAllByRole("listitem");
    expect(pills.map((pill) => pill.textContent)).toEqual(["Web", "Mobile", "SaaS", "ERP / CRM", "Cloud"]);
  });

  it("renders the code editor card with a decorative blinking cursor and both floating badges", () => {
    const { container } = render(<Hero />);

    const card = screen.getByRole("figure", { name: "mihawk.config.ts" });
    expect(card).toHaveTextContent("export const project = {");
    expect(card).toHaveTextContent('platforms: ["web", "ios", "android"]');
    expect(card.querySelector(".motion-safe\\:animate-blink")).toHaveAttribute("aria-hidden", "true");

    expect(screen.getByText("Deployed to production")).toBeInTheDocument();
    expect(screen.getByText("RTL ready · عربي")).toBeInTheDocument();
    expect(container.querySelectorAll("svg:not([aria-hidden='true'])")).toHaveLength(0);
  });
});
