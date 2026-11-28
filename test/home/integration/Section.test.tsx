import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { SectionTone } from "@/components/ui/types";
import { createItemContext } from "@/lib/createItemContext";
import type { ItemProviderProps } from "@/lib/types";

describe("Section + SectionHeading", () => {
  it("labels the section with the heading it contains", () => {
    render(
      <Section id="demo">
        <SectionHeading label="09 — demo" title="Demo title" />
      </Section>,
    );

    const heading = screen.getByRole("heading", { level: 2, name: "Demo title" });
    expect(heading).toHaveAttribute("id", "demo-heading");
    expect(screen.getByRole("region", { name: "Demo title" })).toHaveAttribute("aria-labelledby", "demo-heading");
    expect(screen.getByText("09 — demo")).toHaveClass("font-mono");
  });

  it.each<[SectionTone, string]>([
    ["ivory", "text-gold-ink"],
    ["sand", "text-gold-ink-deep"],
    ["navy", "text-gold"],
  ])("uses an AA-safe label color on %s sections", (tone, labelClass) => {
    render(
      <Section id="tone" tone={tone}>
        <SectionHeading label="label" title="Title" />
      </Section>,
    );
    expect(screen.getByText("label")).toHaveClass(labelClass);
  });

  it("renders the optional accent, description and aside", () => {
    render(
      <Section id="rich">
        <SectionHeading label="l" title="Sharp vision." accent="Smart solutions." description="Why us">
          <a href="#x">Aside link</a>
        </SectionHeading>
      </Section>,
    );

    expect(screen.getByText("Smart solutions.")).toHaveClass("font-accent");
    expect(screen.getByText("Why us")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Aside link" })).toBeInTheDocument();
  });

  it("supports the narrow width and bottom-only padding", () => {
    const { container } = render(
      <Section id="narrow" width="narrow" padding="bottom">
        <p>content</p>
      </Section>,
    );
    const inner = container.querySelector("section > div");
    expect(inner).toHaveClass("max-w-narrow", "section-pb");
  });
});

describe("createItemContext", () => {
  const Demo = createItemContext<{ label: string }>("Demo");

  function Root({ item, children }: ItemProviderProps<{ label: string }>) {
    return <Demo.ItemProvider item={item}>{children}</Demo.ItemProvider>;
  }

  function Label() {
    return <span>{Demo.useItem().label}</span>;
  }

  it("gives sub-components the item without prop drilling", () => {
    render(
      <Root item={{ label: "from context" }}>
        <Label />
      </Root>,
    );
    expect(screen.getByText("from context")).toBeInTheDocument();
  });

  it("throws a helpful error when used outside the root", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Label />)).toThrow("Demo sub-components must be rendered inside <Demo.Root>");
    consoleError.mockRestore();
  });
});
