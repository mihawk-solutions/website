import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Footer } from "@/features/home/components/footer/Footer";
import { render } from "./intl";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));

describe("Footer", () => {
  it("places the unmodified horizontal logo on an ivory panel", () => {
    render(<Footer />);

    const logo = screen.getByRole("img", { name: "Mihawk Solutions" });
    expect(logo).toHaveAttribute("src", "/brand/mihawk-logo-horizontal.png");
    expect(logo.className).not.toMatch(/invert|filter|grayscale|brightness/);
    expect(logo.parentElement).toHaveClass("bg-ivory");
    expect(screen.getByText("// sharp vision. smart solutions.")).toBeInTheDocument();
  });

  it("renders only the columns whose sections are visible", () => {
    render(<Footer />);

    const columns = screen.getAllByRole("heading", { level: 3 }).map((heading) => heading.textContent);
    expect(columns).toEqual(["Services", "Company"]);
    expect(screen.queryByRole("link", { name: "Mihawk Dental" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Mihawk Inventory" })).not.toBeInTheDocument();

    const company = screen.getByRole("heading", { name: "Company" }).closest("li") as HTMLElement;
    expect(
      within(company)
        .getAllByRole("link")
        .map((link) => link.getAttribute("href")),
    ).toEqual(["#process", "#contact"]);
  });

  it("shows the copyright line", () => {
    render(<Footer />);
    expect(screen.getByText("© 2026 Mihawk Solutions. All rights reserved.")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
