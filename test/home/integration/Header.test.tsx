import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "@/features/home/components/header/Header";
import { installMatchMedia } from "./helpers";
import { routerReplace } from "./i18nMock";
import { render } from "./intl";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));
vi.mock("@/services/i18n", async () => (await import("./i18nMock")).i18nMock);

beforeEach(() => {
  installMatchMedia();
  routerReplace.mockClear();
});

const mobileNav = () => screen.queryByRole("navigation", { name: "Mobile navigation" });

describe("Header", () => {
  it("renders the logo link, the visible section anchors and the CTA", () => {
    render(<Header />);

    expect(screen.getByRole("link", { name: "Mihawk Solutions — home" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("img", { name: "Mihawk Solutions" })).toBeInTheDocument();

    const desktopNav = screen.getByRole("navigation", { name: "Main navigation" });
    const hrefs = within(desktopNav)
      .getAllByRole("link")
      .map((link) => [link.textContent, link.getAttribute("href")]);
    expect(hrefs).toEqual([
      ["Services", "#services"],
      ["Process", "#process"],
      ["FAQ", "#faq"],
    ]);

    expect(screen.getByRole("link", { name: "Start a project" })).toHaveAttribute("href", "#contact");
  });

  it("keeps the mobile menu collapsed until the menu button is pressed", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");
    expect(button).toHaveAttribute("aria-controls");
    expect(mobileNav()).not.toBeInTheDocument();

    await user.click(button);

    const openButton = screen.getByRole("button", { name: "Close menu" });
    expect(openButton).toHaveAttribute("aria-expanded", "true");
    await waitFor(() => expect(mobileNav()).toBeVisible());
    expect(document.getElementById(openButton.getAttribute("aria-controls") ?? "")).toBeVisible();
  });

  it("closes the mobile menu with Escape and returns focus to the button", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));

    await user.keyboard("{Escape}");

    await waitFor(() => expect(mobileNav()).not.toBeInTheDocument());
    expect(screen.getByRole("button", { name: "Open menu" })).toHaveFocus();
  });

  it("closes the mobile menu after a link is chosen", async () => {
    const user = userEvent.setup();
    render(<Header />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));

    await user.click(within(mobileNav() as HTMLElement).getByRole("link", { name: "Process" }));

    await waitFor(() => expect(mobileNav()).not.toBeInTheDocument());
  });

  it("shows the current locale as pressed and navigates to the other language on click", async () => {
    const user = userEvent.setup();
    render(<Header />);
    const group = screen.getByRole("group", { name: "Language" });
    const en = within(group).getByRole("button", { name: "EN" });
    const ar = within(group).getByRole("button", { name: "عربي" });

    expect(en).toHaveAttribute("aria-pressed", "true");
    expect(ar).toHaveAttribute("aria-pressed", "false");
    expect(ar).toHaveAttribute("lang", "ar");

    await user.click(en);
    expect(routerReplace).not.toHaveBeenCalled();

    await user.click(ar);
    expect(routerReplace).toHaveBeenCalledWith("/", { locale: "ar", scroll: false });
  });

  it("renders Arabic labels and marks عربي as the current language on the Arabic page", async () => {
    const user = userEvent.setup();
    render(<Header />, "ar");

    const nav = screen.getByRole("navigation", { name: "التنقل الرئيسي" });
    expect(within(nav).getAllByRole("link").map((link) => link.textContent)).toEqual([
      "الخدمات",
      "آلية العمل",
      "الأسئلة الشائعة",
    ]);
    expect(screen.getByRole("link", { name: "ابدأ مشروعك" })).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("button", { name: "فتح القائمة" })).toBeInTheDocument();

    const group = screen.getByRole("group", { name: "اللغة" });
    expect(within(group).getByRole("button", { name: "عربي" })).toHaveAttribute("aria-pressed", "true");

    await user.click(within(group).getByRole("button", { name: "EN" }));
    expect(routerReplace).toHaveBeenCalledWith("/", { locale: "en", scroll: false });
  });
});
