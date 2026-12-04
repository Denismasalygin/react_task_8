import { create } from "zustand";
import { ThemeState } from "@/features/theme-switcher/model/ThemeState.types";
import { applyTheme } from "@/features/theme-switcher/model/utils/applyTheme";
import { saveTheme } from "@/features/theme-switcher/model/utils/saveTheme";
import { Theme } from "@/features/theme-switcher/model/theme.enum";
import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";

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
