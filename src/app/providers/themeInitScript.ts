export const themeInitScript = `
  (() => {
    try {
      const savedTheme = localStorage.getItem("app-theme");

      document.documentElement.dataset.theme =
        savedTheme === "dark" ? "dark" : "light";
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  })();
`;
