import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useLanguage } from "@/features/home/hooks/useLanguage";

const { replace, state } = vi.hoisted(() => ({
  replace: vi.fn(),
  state: { locale: "en", pathname: "/" },
}));

vi.mock("next-intl", () => ({ useLocale: () => state.locale }));
vi.mock("@/services/i18n", () => ({
  useRouter: () => ({ replace }),
  usePathname: () => state.pathname,
}));

beforeEach(() => {
  replace.mockClear();
  state.locale = "en";
  state.pathname = "/";
});

describe("useLanguage", () => {
  it("exposes the current route locale as the active language", () => {
    expect(renderHook(() => useLanguage()).result.current.active).toBe("en");

    state.locale = "ar";
    expect(renderHook(() => useLanguage()).result.current.active).toBe("ar");
  });

  it("navigates to the same page in the other language (the pathname has no locale prefix) without scrolling to the top", () => {
    const { result } = renderHook(() => useLanguage());

    result.current.select("ar");

    expect(replace).toHaveBeenCalledWith("/", { locale: "ar", scroll: false });
  });

  it("does nothing when the current language is selected again", () => {
    state.locale = "ar";
    const { result } = renderHook(() => useLanguage());

    result.current.select("ar");

    expect(replace).not.toHaveBeenCalled();
  });
});
