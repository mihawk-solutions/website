import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FaqItemList } from "@/features/home/components/faq/FaqItem";
import type { FaqEntry } from "@/features/home/types";
import { installMatchMedia } from "./helpers";
import { render } from "./intl";

const { animate } = vi.hoisted(() => ({ animate: vi.fn() }));

vi.mock("motion/mini", () => ({ animate }));

const ITEMS: FaqEntry[] = [{ id: "why", question: "Why?", answer: "Because." }];

beforeEach(() => {
  animate.mockReset().mockReturnValue({ finished: Promise.resolve() });
  installMatchMedia(false);
});

function setup() {
  const { container } = render(<FaqItemList items={ITEMS} />);
  const details = container.querySelector("details") as HTMLDetailsElement;
  return { details, summary: screen.getByText("Why?"), body: details.querySelector("[data-details-body]") as HTMLElement };
}

describe("FAQ item — animated open and close (motion allowed)", () => {
  it("opens with a height and fade animation, then clears the inline styles", async () => {
    const user = userEvent.setup();
    const { details, summary, body } = setup();

    await user.click(summary);

    await waitFor(() => expect(details.open).toBe(true));
    expect(details.dataset.state).toBe("open");
    expect(animate).toHaveBeenCalledTimes(1);
    const [target, keyframes] = animate.mock.calls[0];
    expect(target).toBe(body);
    expect(keyframes.height[0]).toBe("0px");
    expect(keyframes.opacity).toEqual([0, 1]);
    await waitFor(() => expect(body.style.height).toBe(""));
  });

  it("closes with an animation first and only then closes the <details>", async () => {
    const user = userEvent.setup();
    const { details, summary } = setup();
    await user.click(summary);
    await waitFor(() => expect(details.open).toBe(true));

    await user.click(summary);

    expect(details.dataset.state).toBe("closed");
    await waitFor(() => expect(details.open).toBe(false));
    expect(animate).toHaveBeenCalledTimes(2);
    expect(animate.mock.calls[1][1].opacity).toEqual([1, 0]);
  });

  it("ignores another click on the summary while an animation is running", async () => {
    animate.mockReturnValue({ finished: new Promise(() => {}) });
    const user = userEvent.setup();
    const { summary } = setup();

    await user.click(summary);
    await user.click(summary);

    expect(animate).toHaveBeenCalledTimes(1);
  });

  it("does not animate for clicks on the answer itself", async () => {
    const user = userEvent.setup();
    const { details } = setup();
    details.open = true;

    await user.click(screen.getByText("Because."));

    expect(animate).not.toHaveBeenCalled();
    expect(details.open).toBe(true);
  });
});

describe("FAQ item — reduced motion", () => {
  it("lets the browser toggle the <details> natively, with no animation", async () => {
    installMatchMedia(true);
    const user = userEvent.setup();
    const { details, summary } = setup();

    await user.click(summary);

    expect(details.open).toBe(true);
    expect(animate).not.toHaveBeenCalled();
  });
});
