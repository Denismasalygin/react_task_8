import { Theme } from "@/features/theme-switcher/model/theme.enum";

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}
