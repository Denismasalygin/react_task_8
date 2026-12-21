import { create } from "zustand";

import type { ThemeState } from "./theme.types";
import { Theme } from "./theme.types";
import { THEME_STORAGE_KEY } from "./constants";
import { applyTheme } from "./utils/applyTheme";
import { saveTheme } from "./utils/saveTheme";

let mediaQuery: MediaQueryList | null = null;

function handleSystemThemeChange(): void {
  const theme = useThemeStore.getState().theme;

  if (theme === Theme.System) {
    applyTheme(Theme.System);
  }
}

function subscribeToSystemTheme(): void {
  if (mediaQuery) {
    mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }

  mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", handleSystemThemeChange);
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: Theme.System,

  setTheme: (theme) => {
    applyTheme(theme);
    saveTheme(theme);

    if (theme === Theme.System) {
      subscribeToSystemTheme();
    } else if (mediaQuery) {
      mediaQuery.removeEventListener("change", handleSystemThemeChange);
      mediaQuery = null;
    }

    set({ theme });
  },

  syncTheme: () => {
    let theme = Theme.System;

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

      if (savedTheme === Theme.System || savedTheme === Theme.Light || savedTheme === Theme.Dark) {
        theme = savedTheme;
      }
    } catch (error) {
      console.warn("Не удалось прочитать тему из localStorage:", error);
    }

    applyTheme(theme);

    if (theme === Theme.System) {
      subscribeToSystemTheme();
    }

    set({ theme });
  },
}));
