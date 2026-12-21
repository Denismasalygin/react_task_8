import { create } from "zustand";

import type { ThemePreference, ThemeState } from "./theme.type";
import { Theme } from "./theme.type";
import { DARK_THEME_QUERY, THEME_STORAGE_KEY } from "./constants";
import { applyTheme } from "./utils/applyTheme";
import { saveTheme } from "./utils/saveTheme";

function resolveTheme(preference: ThemePreference): Theme {
  if (preference !== "system") return preference;

  const dark =
    window.matchMedia?.(DARK_THEME_QUERY).matches ??
    document.documentElement.dataset.theme === Theme.Dark;
  return dark ? Theme.Dark : Theme.Light;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: Theme.Light,
  preference: "system",

  setTheme: (preference) => {
    const theme = resolveTheme(preference);
    applyTheme(theme);
    saveTheme(preference);
    set({ theme, preference });
  },

  syncTheme: () => {
    let preference: ThemePreference = "system";

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === Theme.Dark || savedTheme === Theme.Light) preference = savedTheme;
    } catch (error) {
      console.warn("Не удалось прочитать тему из localStorage:", error);
    }

    const theme = resolveTheme(preference);
    applyTheme(theme);
    set({ theme, preference });
  },
}));
