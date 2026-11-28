import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GoldArcs } from "@/components/ui/GoldArcs";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { MediaSlot } from "@/components/ui/MediaSlot";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));

describe("ButtonLink / Button", () => {
  it("renders the three variants from named tokens", () => {
    render(
      <>
        <ButtonLink href="#a" variant="gold">Gold</ButtonLink>
        <ButtonLink href="#b" variant="navy">Navy</ButtonLink>
        <ButtonLink href="#c" variant="outline">Outline</ButtonLink>
      </>,
    );

    expect(screen.getByRole("link", { name: "Gold" })).toHaveClass("bg-gold", "text-navy");
    expect(screen.getByRole("link", { name: "Navy" })).toHaveClass("bg-navy", "text-ivory");
    expect(screen.getByRole("link", { name: "Outline" })).toHaveClass("border-navy-edge", "text-ivory");
  });

  it("opens only absolute URLs in a new tab with a safe rel", () => {
    render(
      <>
        <ButtonLink href="#contact">Internal</ButtonLink>
        <ButtonLink href="https://wa.me/1">External</ButtonLink>
      </>,
    );

    expect(screen.getByRole("link", { name: "Internal" })).not.toHaveAttribute("target");
    const external = screen.getByRole("link", { name: "External" });
    expect(external).toHaveAttribute("target", "_blank");
    expect(external).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders a real button that defaults to type=button and can be disabled", () => {
    render(
      <>
        <Button>Plain</Button>
        <Button type="submit" disabled icon="whatsapp">Send</Button>
      </>,
    );

    expect(screen.getByRole("button", { name: "Plain" })).toHaveAttribute("type", "button");
    const send = screen.getByRole("button", { name: "Send" });
    expect(send).toHaveAttribute("type", "submit");
    expect(send).toBeDisabled();
    expect(send.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
  });
});

describe("GoldArcs", () => {
  it("is decorative and renders the hero preset with the end dot", () => {
    const { container } = render(<GoldArcs variant="hero" className="size-10" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("size-10");
    expect(container.querySelectorAll("path")).toHaveLength(3);
    expect(container.querySelectorAll("circle")).toHaveLength(1);
  });

  it("draws the arcs in (and pops the end dot) only when asked to", () => {
    const drawn = render(<GoldArcs variant="hero" draw />).container;
    const paths = [...drawn.querySelectorAll("path")];
    expect(paths.every((path) => path.getAttribute("pathLength") === "1")).toBe(true);
    expect(paths.every((path) => path.classList.contains("draw-stroke"))).toBe(true);
    expect(drawn.querySelector("circle")).toHaveClass("pop-in");

    const still = render(<GoldArcs variant="hero" />).container;
    expect(still.querySelector("path")).not.toHaveClass("draw-stroke");
    expect(still.querySelector("path")).not.toHaveAttribute("pathLength");
    expect(still.querySelector("circle")).not.toHaveClass("pop-in");
  });

  it("flows the arcs outward as ONE set (so they stay in step) only when asked to", () => {
    const flowing = render(<GoldArcs variant="hero" flow />).container;
    const groups = [...flowing.querySelectorAll("g")];
    expect(groups).toHaveLength(1);
    expect(groups[0]).toHaveClass("arc-flow");
    expect(groups[0].querySelectorAll("path")).toHaveLength(3);
    expect(groups[0].querySelector("circle")).toBeInTheDocument();

    const still = render(<GoldArcs variant="hero" />).container;
    expect(still.querySelector("g")).not.toHaveClass("arc-flow");
  });

  it("renders the subtle and ink presets with their tones", () => {
    const subtle = render(<GoldArcs variant="subtle" />).container;
    expect(subtle.querySelectorAll("path")).toHaveLength(2);
    expect(subtle.querySelector("path")).toHaveClass("stroke-gold");
    expect(subtle.querySelectorAll("circle")).toHaveLength(0);

    const ink = render(<GoldArcs variant="ink" />).container;
    expect(ink.querySelector("path")).toHaveClass("stroke-navy");
  });
});

describe("Icon", () => {
  it("is aria-hidden and follows currentColor", () => {
    const { container } = render(<Icon name="check" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute("stroke", "currentColor");
  });
});

describe("Logo", () => {
  it("renders the horizontal file as provided, with alt text", () => {
    render(<Logo variant="horizontal" sizes="160px" />);
    const logo = screen.getByRole("img", { name: "Mihawk Solutions" });
    expect(logo).toHaveAttribute("src", "/brand/mihawk-logo-horizontal.png");
    expect(logo).toHaveAttribute("width", "990");
    expect(logo).toHaveAttribute("height", "324");
  });

  it("can be decorative (empty alt)", () => {
    const { container } = render(<Logo variant="vertical" sizes="220px" decorative />);
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });
});

describe("MediaSlot", () => {
  const media = { src: null, alt: "Alt text", label: "[ screenshot ]", caption: "Caption" };

  it("renders a marked placeholder when there is no source", () => {
    const { container } = render(<MediaSlot media={media} tone="dark" aspect="video" />);
    expect(container.querySelector("[data-placeholder='true']")).toBeInTheDocument();
    expect(screen.getByText("[ screenshot ]")).toBeInTheDocument();
    expect(screen.getByText("Caption")).toBeInTheDocument();
    expect(container.querySelector("img")).toBeNull();
  });

  it("renders the image when a source is configured", () => {
    render(<MediaSlot media={{ ...media, src: "/x.png" }} tone="light" aspect="photo" />);
    expect(screen.getByRole("img", { name: "Alt text" })).toHaveAttribute("src", "/x.png");
    expect(screen.queryByText("[ screenshot ]")).not.toBeInTheDocument();
  });
});
