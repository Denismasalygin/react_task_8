import { create } from "zustand";
import { ThemeState } from "@/features/theme-switcher/model/ThemeState.types";
import { applyTheme } from "@/features/theme-switcher/model/utils/applyTheme";
import { saveTheme } from "@/features/theme-switcher/model/utils/saveTheme";
import { Theme } from "@/features/theme-switcher/model/theme.enum";
import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: Theme.Light,

  setTheme: (theme) => {
    applyTheme(theme);
    saveTheme(theme);
    set({ theme });
  },

  toggleTheme: () => {
    const currentTheme = get().theme;
    const nextTheme = currentTheme === Theme.Light ? Theme.Dark : Theme.Light;

    applyTheme(nextTheme);
    saveTheme(nextTheme);
    set({ theme: nextTheme });
  },

  syncTheme: () => {
    let theme = document.documentElement.dataset.theme === Theme.Dark ? Theme.Dark : Theme.Light;

    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);

      if (savedTheme === Theme.Dark || savedTheme === Theme.Light) {
        theme = savedTheme;
      }
    } catch {}

    applyTheme(theme);
    set({ theme });
  },
}));
