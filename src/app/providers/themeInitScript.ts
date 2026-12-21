import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";

export const themeInitScript = `
  (() => {
    try {
      const savedTheme = localStorage.getItem(
        ${JSON.stringify(THEME_STORAGE_KEY)}
      );

      const theme =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : "system";

      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      document.documentElement.dataset.theme =
        theme === "system"
          ? prefersDark ? "dark" : "light"
          : theme;
    } catch {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;

      document.documentElement.dataset.theme =
        prefersDark ? "dark" : "light";
    }
  })();
`;
