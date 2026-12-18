import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";
import { Theme } from "@/features/theme-switcher/model/theme.types";

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch (error) {
    console.warn("Не удалось сохранить тему в localStorage:", error);
  }
}
