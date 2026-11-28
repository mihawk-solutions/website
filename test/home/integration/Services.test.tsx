import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Services } from "@/features/home/components/services/Services";
import { WhyMihawk } from "@/features/home/components/why/WhyMihawk";
import { render } from "./intl";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));

describe("Services (01)", () => {
  it("renders the labelled section with six cards", () => {
    render(<Services />);

    const region = screen.getByRole("region", { name: /Full-cycle software development/ });
    expect(region).toHaveAttribute("id", "services");
    expect(within(region).getByText("01 — services")).toBeInTheDocument();

    const titles = within(region)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(titles).toEqual([
      "Web applications",
      "Mobile apps",
      "ERP & CRM",
      "UI/UX design",
      "Cloud & DevOps",
      "Maintenance & support",
    ]);
    expect(within(region).getAllByRole("listitem")).toHaveLength(6);
  });

  it("renders only the last card on the dark tone", () => {
    render(<Services />);

    // <li> > lift/shadow wrapper > clipped card
    const cards = screen.getAllByRole("listitem").map((item) => item.firstElementChild?.firstElementChild);
    expect(cards.map((card) => card?.classList.contains("bg-navy"))).toEqual([
      false,
      false,
      false,
      false,
      false,
      true,
    ]);
    expect(cards.every((card) => card?.classList.contains("cut-corner"))).toBe(true);
  });

  it("puts the hover lift and shadow on a wrapper around the clipped card (clip-path would cut a box-shadow off)", () => {
    render(<Services />);

    for (const item of screen.getAllByRole("listitem")) {
      const wrapper = item.firstElementChild;
      expect(wrapper).toHaveClass("card-lift-clipped");
      expect(wrapper?.firstElementChild).toHaveClass("cut-corner");
      expect(wrapper?.firstElementChild).not.toHaveClass("card-lift");
    }
  });
});

describe("Why Mihawk (02)", () => {
  it("renders the headline with the italic accent and four pillars", () => {
    render(<WhyMihawk />);

    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading).toHaveTextContent("Sharp vision. Smart solutions.");
    expect(within(heading).getByText("Smart solutions.")).toHaveClass("font-accent");
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(4);
  });

  it("shows the vertical logo, unmodified, as a decorative image on an ivory circle", () => {
    const { container } = render(<WhyMihawk />);

    const logo = container.querySelector("img");
    expect(logo).toHaveAttribute("src", "/brand/mihawk-logo-vertical.png");
    expect(logo).toHaveAttribute("alt", "");
    expect(logo?.className).not.toMatch(/invert|filter|grayscale|brightness/);
    expect(logo?.parentElement).toHaveClass("bg-ivory", "border-gold");
  });
});
