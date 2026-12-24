import { DARK_THEME_QUERY, THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";

export const themeInitScript = `
  (() => {
    let theme;
    try {
      theme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    } catch {}
    if (theme !== "light" && theme !== "dark") {
      theme = window.matchMedia?.(${JSON.stringify(DARK_THEME_QUERY)}).matches ? "dark" : "light";
    }
    document.documentElement.dataset.theme = theme;
  })();
`;
