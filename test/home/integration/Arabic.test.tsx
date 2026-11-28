import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomePage } from "@/features/home/HomePage";
import { installMatchMedia } from "./helpers";
import { routerReplace } from "./i18nMock";
import { render } from "./intl";

vi.mock("next/image", async () => ({ default: (await import("./helpers")).MockImage }));
vi.mock("@/services/i18n", async () => (await import("./i18nMock")).i18nMock);

beforeEach(() => {
  installMatchMedia();
  routerReplace.mockClear();
});

afterEach(() => vi.restoreAllMocks());

describe("Arabic homepage (ar)", () => {
  it("renders the hero headline with the gold highlight placed inside the Arabic sentence", () => {
    render(<HomePage />, "ar");

    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toHaveTextContent("نصنع برمجياتنا بدقّة الصقر.");
    expect(within(heading).getByText("دقّة")).toHaveClass("text-gold");
    expect(screen.getByRole("link", { name: "احجز استشارة مجانية ←" })).toHaveAttribute("href", "#contact");
  });

  it("translates the section headings, labels and FAQ, including the payment terms", () => {
    render(<HomePage />, "ar");

    expect(screen.getByText("01 — الخدمات")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "تطوير برمجيات متكامل تحت سقف واحد." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "رؤية حادّة. حلول ذكية." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3, name: "تطبيقات الجوال" })).toBeInTheDocument();
    expect(screen.getByText("من يملك الشيفرة المصدرية؟")).toBeInTheDocument();
    expect(screen.getByText("كيف تتم المدفوعات؟")).toBeInTheDocument();
    expect(screen.getByText(/تُسلَّم الشيفرة المصدرية بعد دفع القسط الأخير/)).toBeInTheDocument();
  });

  it("keeps the code card and the email line left-to-right inside the right-to-left page", () => {
    render(<HomePage />, "ar");

    expect(screen.getByRole("figure", { name: "mihawk.config.ts" })).toHaveAttribute("dir", "ltr");
    expect(screen.getByText("info@mihawksolutions.com")).toHaveAttribute("dir", "ltr");
    expect(screen.getByText("جليم، الإسكندرية، مصر")).not.toHaveAttribute("dir");
  });

  it("shows Arabic contact copy and hours (no WhatsApp button) and the Arabic footer", () => {
    render(<HomePage />, "ar");

    expect(screen.getByRole("heading", { level: 2, name: "لديك مشروع في بالك؟ لنبنِه معًا." })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "تواصل عبر واتساب" })).not.toBeInTheDocument();
    expect(screen.getByText("كل يوم ما عدا الجمعة، من 9:00 صباحًا حتى 7:00 مساءً")).toBeInTheDocument();
    expect(screen.getByText("© 2026 Mihawk Solutions. جميع الحقوق محفوظة.")).toBeInTheDocument();
    expect(screen.getByText("// رؤية حادّة. حلول ذكية.")).toBeInTheDocument();
  });

  it("validates the form in Arabic", async () => {
    const user = userEvent.setup();
    render(<HomePage />, "ar");

    await user.click(screen.getByRole("button", { name: "إرسال الرسالة" }));

    expect(screen.getByText("يرجى إدخال اسمك.")).toBeInTheDocument();
    expect(screen.getByText("يرجى إدخال بريدك الإلكتروني.")).toBeInTheDocument();
    expect(screen.getByText("يرجى اختيار نوع مشروع واحد على الأقل.")).toBeInTheDocument();
    expect(screen.getByText("يرجى إخبارنا قليلًا عن مشروعك.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("الاسم"), "م");
    await user.click(screen.getByRole("button", { name: "إرسال الرسالة" }));
    expect(screen.getByText("يجب ألا يقل اسمك عن 2 حرفًا.")).toBeInTheDocument();
  });

  it("offers the Arabic project types as removable chips", async () => {
    const user = userEvent.setup();
    render(<HomePage />, "ar");

    await user.click(screen.getByLabelText("نوع المشروع"));
    await user.click(screen.getByRole("checkbox", { name: "منصة SaaS" }));
    await user.click(screen.getByRole("checkbox", { name: "تطبيق سطح المكتب" }));

    const chips = screen.getByRole("list", { name: "أنواع المشاريع المختارة" });
    expect(within(chips).getAllByRole("listitem").map((chip) => chip.textContent)).toEqual([
      "تطبيق سطح المكتب",
      "منصة SaaS",
    ]);
    expect(screen.getByRole("button", { name: "إزالة منصة SaaS" })).toBeInTheDocument();
  });

  it("opens and closes the Arabic mobile menu", async () => {
    const user = userEvent.setup();
    render(<HomePage />, "ar");

    await user.click(screen.getByRole("button", { name: "فتح القائمة" }));
    const menu = screen.getByRole("navigation", { name: "قائمة التنقل للجوال" });
    expect(within(menu).getAllByRole("link").map((link) => link.textContent)).toEqual([
      "الخدمات",
      "آلية العمل",
      "الأسئلة الشائعة",
    ]);

    await user.click(screen.getByRole("button", { name: "إغلاق القائمة" }));
    await waitFor(() =>
      expect(screen.queryByRole("navigation", { name: "قائمة التنقل للجوال" })).not.toBeInTheDocument(),
    );
  });
});

describe.each(["en", "ar"] as const)("homepage in %s", (locale) => {
  it("renders the same structure with no missing or untranslated message keys", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(<HomePage />, locale);

    const ids = [...container.querySelectorAll("main > section")].map((section) => section.id);
    expect(ids).toEqual(["", "services", "why-mihawk", "process", "engagement", "faq", "contact"]);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(consoleError).not.toHaveBeenCalled();
    container.querySelector("figure")?.remove(); // the code card legitimately contains braces
    expect(container.textContent).not.toMatch(
      /\b(?:metadata|header|hero|sections|services|why|products|work|process|engagement|faq|contact|validation|footer|notFound)\.[A-Za-z]/,
    );
    expect(container.textContent).not.toMatch(/[{}]|undefined/);
  });
});
