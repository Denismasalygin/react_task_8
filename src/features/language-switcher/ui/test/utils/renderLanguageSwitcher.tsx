import { vi } from "vitest";
import useLanguageSwitcher from "../../../hooks/useLanguageSwitcher";
import LanguageSwitcher from "../../LanguageSwitcher";
import { renderWithIntl } from "./renderWithIntl/renderWithIntl";
import { Locale } from "@/i18n/locale.enum";
import { handleToggle } from "../constant";

vi.mock("@/features/language-switcher/hooks/useLanguageSwitcher", () => ({
  default: vi.fn(),
}));

export function renderLanguageSwitcher(locale: Locale = Locale.Ru, collapsed = false) {
  vi.mocked(useLanguageSwitcher).mockReturnValue({
    locale,
    handleToggle,
  });

  return renderWithIntl(<LanguageSwitcher collapsed={collapsed} />, { locale });
}
