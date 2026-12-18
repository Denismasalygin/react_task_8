import { Theme } from "@/features/theme-switcher/model/theme.types";

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}
