import { screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { HomePage } from "@/features/home/HomePage";
import { installMatchMedia } from "./helpers";
import { render } from "./intl";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));
vi.mock("@/services/i18n", async () => (await import("./i18nMock")).i18nMock);

installMatchMedia();

describe("HomePage", () => {
  it("composes the sections in design order inside the page landmarks", () => {
    const { container } = render(<HomePage />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    const ids = [...container.querySelectorAll("main > section")].map((section) => section.id);
    expect(ids).toEqual([
      "",
      "services",
      "why-mihawk",
      "process",
      "engagement",
      "faq",
      "contact",
    ]);
  });

  it("hides the Products and Selected Work sections and every link to them", () => {
    const { container } = render(<HomePage />);

    expect(container.querySelector("#products, #work")).toBeNull();
    expect(container.querySelector("a[href='#products'], a[href='#work']")).toBeNull();
    expect(screen.queryByText("03 — products")).not.toBeInTheDocument();
    expect(screen.queryByText("04 — selected work")).not.toBeInTheDocument();
    expect(screen.queryByText(/dental.mihawksolutions.com/)).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "See our work" })).not.toBeInTheDocument();
  });

  it("has exactly one h1 and every section is labelled by an existing heading", () => {
    const { container } = render(<HomePage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    for (const section of container.querySelectorAll("main > section")) {
      const labelledBy = section.getAttribute("aria-labelledby") ?? "";
      expect(document.getElementById(labelledBy)).not.toBeNull();
    }
  });

  it("resolves every in-page anchor (header, hero, footer, skip link) to an element", () => {
    const { container } = render(<HomePage />);

    const anchors = [...container.querySelectorAll("a[href^='#']")];
    expect(anchors.length).toBeGreaterThanOrEqual(10);
    for (const anchor of anchors) {
      expect(container.querySelector(anchor.getAttribute("href") as string)).not.toBeNull();
    }
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main-content");
  });

  it("gives every image an alt attribute and uses no inline styles or arbitrary color classes", () => {
    const { container } = render(<HomePage />);

    for (const image of container.querySelectorAll("img")) expect(image).toHaveAttribute("alt");
    expect(container.querySelectorAll("[style]")).toHaveLength(0);
    expect(container.innerHTML).not.toMatch(/(?:bg|text|border|fill|stroke)-\[(?:#|rgb|hsl)/i);
  });

  it("keeps decorative SVGs out of the accessibility tree", () => {
    const { container } = render(<HomePage />);
    expect(container.querySelectorAll("svg:not([aria-hidden='true'])")).toHaveLength(0);
  });
});
