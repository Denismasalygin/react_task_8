import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";

export const themeInitScript = `
  (() => {
    try {
      const savedTheme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});

      document.documentElement.dataset.theme =
        savedTheme === "dark" ? "dark" : "light";
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;
