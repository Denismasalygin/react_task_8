import { beforeEach, describe, expect, it } from "vitest";
import { useThemeStore } from "./theme.store";
import { Theme } from "./theme.enum";
import { THEME_STORAGE_KEY } from "./constants";

describe("useThemeStore", () => {
  beforeEach(() => {
    localStorage.clear();

    delete document.documentElement.dataset.theme;

    useThemeStore.setState({
      theme: Theme.Light,
    });
  });

  it("sets the selected theme", () => {
    useThemeStore.getState().setTheme(Theme.Dark);

    expect(useThemeStore.getState().theme).toBe(Theme.Dark);
    expect(document.documentElement.dataset.theme).toBe(Theme.Dark);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Dark);
  });

  it("toggles from light theme to dark", () => {
    useThemeStore.getState().toggleTheme();

    expect(useThemeStore.getState().theme).toBe(Theme.Dark);
    expect(document.documentElement.dataset.theme).toBe(Theme.Dark);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Dark);
  });

  it("toggles from dark theme to light", () => {
    useThemeStore.setState({
      theme: Theme.Dark,
    });

    useThemeStore.getState().toggleTheme();

    expect(useThemeStore.getState().theme).toBe(Theme.Light);
    expect(document.documentElement.dataset.theme).toBe(Theme.Light);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Light);
  });

  it("restores dark theme from localStorage", () => {
    document.documentElement.dataset.theme = Theme.Light;
    localStorage.setItem(THEME_STORAGE_KEY, Theme.Dark);

    useThemeStore.getState().syncTheme();

    expect(useThemeStore.getState().theme).toBe(Theme.Dark);
    expect(document.documentElement.dataset.theme).toBe(Theme.Dark);
  });

  it("uses the HTML theme when localStorage is empty", () => {
    document.documentElement.dataset.theme = Theme.Dark;

    useThemeStore.getState().syncTheme();

    expect(useThemeStore.getState().theme).toBe(Theme.Dark);
  });

  it("defaults to light theme when no saved theme exists", () => {
    useThemeStore.getState().syncTheme();

    expect(useThemeStore.getState().theme).toBe(Theme.Light);
    expect(document.documentElement.dataset.theme).toBe(Theme.Light);
  });

  it("uses HTML theme when saved theme is invalid", () => {
    document.documentElement.dataset.theme = Theme.Dark;
    localStorage.setItem(THEME_STORAGE_KEY, "invalid");

    useThemeStore.getState().syncTheme();

    expect(useThemeStore.getState().theme).toBe(Theme.Dark);
    expect(document.documentElement.dataset.theme).toBe(Theme.Dark);
  });
});
