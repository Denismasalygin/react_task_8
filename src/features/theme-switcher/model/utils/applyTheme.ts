import { Theme } from "@/features/theme-switcher/model/theme.types";

export function applyTheme(theme: Theme): void {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const actualTheme = theme === Theme.System ? (prefersDark ? Theme.Dark : Theme.Light) : theme;

  document.documentElement.dataset.theme = actualTheme;
}
