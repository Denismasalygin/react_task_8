import { create } from "zustand";
import type { ThemeState } from "./ThemeState.types";
import { Theme } from "./theme.enum";
import { THEME_STORAGE_KEY } from "./constants";
import { applyTheme } from "./utils/applyTheme";
import { saveTheme } from "./utils/saveTheme";

export const useThemeStore = create<ThemeState>((set) => ({
  theme: Theme.Light,

  setTheme: (theme) => {
    applyTheme(theme);
    saveTheme(theme);
    set({ theme });
  },

  syncTheme: () => {
    let theme = document.documentElement.dataset.theme === Theme.Dark ? Theme.Dark : Theme.Light;

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

      if (savedTheme === Theme.Dark || savedTheme === Theme.Light) {
        theme = savedTheme;
      }
    } catch (error) {
      console.warn("Не удалось прочитать тему из localStorage:", error);
    }

    applyTheme(theme);
    set({ theme });
  },
}));
