import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useLanguageSwitcher from "./useLanguageSwitcher";

const mocks = vi.hoisted(() => ({
  useLocale: vi.fn(),
  usePathname: vi.fn(),
  useRouter: vi.fn(),
  replace: vi.fn(),
}));

vi.mock("next-intl", () => ({
  useLocale: mocks.useLocale,
}));

vi.mock("@/i18n/navigation", () => ({
  usePathname: mocks.usePathname,
  useRouter: mocks.useRouter,
}));

describe("useLanguageSwitcher", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mocks.useLocale.mockReturnValue("ru");
    mocks.usePathname.mockReturnValue("/employees");

    mocks.useRouter.mockReturnValue({
      replace: mocks.replace,
    });
  });

  it("returns the current locale", () => {
    const { result } = renderHook(() => useLanguageSwitcher());

    expect(result.current.locale).toBe("ru");
  });

  it("changes locale from Russian to English", () => {
    const { result } = renderHook(() => useLanguageSwitcher());

    act(() => {
      result.current.handleToggle();
    });

    expect(mocks.replace).toHaveBeenCalledTimes(1);

    expect(mocks.replace).toHaveBeenCalledWith("/employees", {
      locale: "en",
    });
  });

  it("changes locale from English to Russian", () => {
    mocks.useLocale.mockReturnValue("en");

    const { result } = renderHook(() => useLanguageSwitcher());

    act(() => {
      result.current.handleToggle();
    });

    expect(mocks.replace).toHaveBeenCalledTimes(1);

    expect(mocks.replace).toHaveBeenCalledWith("/employees", {
      locale: "ru",
    });
  });

  it("preserves the current pathname when changing locale", () => {
    mocks.usePathname.mockReturnValue("/skills");

    const { result } = renderHook(() => useLanguageSwitcher());

    act(() => {
      result.current.handleToggle();
    });

    expect(mocks.replace).toHaveBeenCalledWith("/skills", {
      locale: "en",
    });
  });
});
