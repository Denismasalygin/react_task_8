import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";
import type { ThemePreference } from "@/features/theme-switcher/model/theme.type";

export function saveTheme(theme: ThemePreference): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn("Не удалось сохранить тему в localStorage:", error);
  }
}
