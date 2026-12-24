import { Theme } from "@/features/theme-switcher/model/theme.type";

export function applyTheme(theme: Theme): void {
  document.documentElement.dataset.theme = theme;
}
