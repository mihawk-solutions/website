import { screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Products } from "@/features/home/components/products/Products";
import { ProductCardList } from "@/features/home/components/products/ProductCard";
import { CaseStudyCardList } from "@/features/home/components/work/CaseStudyCard";
import { SelectedWork } from "@/features/home/components/work/SelectedWork";
import { OWNER_CONTENT } from "@/features/home/data/owner-content";
import { PRODUCTS } from "@/features/home/data/products";
import type { CaseStudyItem, ProductItem } from "@/features/home/types";
import { render } from "./intl";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));

describe("Products (03)", () => {
  it("renders both products with links to their subdomains", () => {
    render(<Products />);

    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(2);

    const dental = within(articles[0]);
    expect(dental.getByRole("heading", { name: "Mihawk Dental" })).toBeInTheDocument();
    expect(dental.getByText("healthcare")).toBeInTheDocument();
    expect(dental.getByRole("link", { name: "dental.mihawksolutions.com →" })).toHaveAttribute(
      "href",
      "https://dental.mihawksolutions.com",
    );

    const inventory = within(articles[1]);
    expect(inventory.getByRole("link", { name: "inventory.mihawksolutions.com →" })).toHaveAttribute(
      "href",
      "https://inventory.mihawksolutions.com",
    );
  });

  it("shows clearly marked screenshot placeholders while no image is configured", () => {
    const { container } = render(<Products />);

    expect(screen.getAllByText("[ screenshot ]")).toHaveLength(2);
    expect(screen.getByText("Mihawk Dental — placeholder")).toBeInTheDocument();
    expect(screen.getByText("Mihawk Inventory — placeholder")).toBeInTheDocument();
    expect(container.querySelectorAll("img")).toHaveLength(0);
  });

  it("shows the screenshot instead of the placeholder when the config value is set", () => {
    const withImage: ProductItem = {
      ...PRODUCTS[0],
      tag: "healthcare",
      description: "Clinic software.",
      screenshotSrc: "/products/dental.png",
    };
    render(<ProductCardList items={[withImage]} />);

    expect(screen.getByRole("img", { name: "Mihawk Dental screenshot" })).toHaveAttribute(
      "src",
      "/products/dental.png",
    );
    expect(screen.queryByText("[ screenshot ]")).not.toBeInTheDocument();
  });
});

describe("Selected work (04)", () => {
  it("renders three placeholder case-study cards and the contact link", () => {
    render(<SelectedWork />);

    expect(screen.getAllByRole("article")).toHaveLength(3);
    expect(screen.getAllByText("[CLIENT TYPE] · [YEAR]")).toHaveLength(3);
    expect(screen.getAllByText("[ project image ]")).toHaveLength(3);
    expect(screen.getByRole("link", { name: "Discuss your project →" })).toHaveAttribute("href", "#contact");
  });

  it("renders a configured case-study image", () => {
    const withImage: CaseStudyItem = {
      ...OWNER_CONTENT.localized.en.caseStudies[0],
      name: "Clinic Portal",
      imageSrc: "/work/clinic.png",
    };
    render(<CaseStudyCardList items={[withImage]} />);

    expect(screen.getByRole("img", { name: "Clinic Portal preview" })).toHaveAttribute("src", "/work/clinic.png");
    expect(screen.queryByText("[ project image ]")).not.toBeInTheDocument();
  });
});
