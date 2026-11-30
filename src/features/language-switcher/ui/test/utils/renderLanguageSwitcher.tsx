import { vi } from "vitest";
import useLanguageSwitcher from "@/features/language-switcher/hooks/useLanguageSwitcher";
import { renderWithIntl } from "@/features/language-switcher/ui/test/utils/renderWithIntl/renderWithIntl";
import LanguageSwitcher from "@/features/language-switcher/ui/LanguageSwitcher";
import { handleToggle } from "@/features/language-switcher/ui/test/constant";

vi.mock("@/features/language-switcher/hooks/useLanguageSwitcher", () => ({
  default: vi.fn(),
}));

export function renderLanguageSwitcher(locale: "ru" | "en" = "ru", collapsed = false) {
  vi.mocked(useLanguageSwitcher).mockReturnValue({
    locale,
    handleToggle,
  });

  return renderWithIntl(<LanguageSwitcher collapsed={collapsed} />, { locale });
}
