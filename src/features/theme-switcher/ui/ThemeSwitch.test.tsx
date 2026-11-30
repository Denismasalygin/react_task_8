import { beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { NextIntlClientProvider } from "next-intl";
import ThemeSwitch from "./ThemeSwitch";
import { Theme } from "@/features/theme-switcher/model/theme.enum";
import { useThemeStore } from "@/features/theme-switcher/model/theme.store";
import { THEME_STORAGE_KEY } from "@/features/theme-switcher/model/constants";

const messages = {
  ThemeSwitcher: {
    label: "Тёмная тема",
  },
};

function renderThemeSwitch() {
  return render(
    <NextIntlClientProvider locale="ru" messages={messages}>
      <ThemeSwitch />
    </NextIntlClientProvider>,
  );
}

describe("ThemeSwitch", () => {
  beforeEach(() => {
    localStorage.clear();

    document.documentElement.dataset.theme = Theme.Light;

    useThemeStore.setState({
      theme: Theme.Light,
    });
  });

  it("renders the switch unchecked when the theme is light", () => {
    renderThemeSwitch();

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    expect(toggle).not.toBeChecked();
  });

  it("renders the switch checked when the theme is dark", () => {
    useThemeStore.getState().setTheme(Theme.Dark);

    renderThemeSwitch();

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    expect(toggle).toBeChecked();
  });

  it("enables dark theme when the switch is clicked", async () => {
    const user = userEvent.setup();

    renderThemeSwitch();

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    await user.click(toggle);

    expect(useThemeStore.getState().theme).toBe(Theme.Dark);
    expect(document.documentElement.dataset.theme).toBe(Theme.Dark);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Dark);
    expect(toggle).toBeChecked();
  });

  it("enables light theme when the switch is clicked again", async () => {
    const user = userEvent.setup();

    useThemeStore.getState().setTheme(Theme.Dark);

    renderThemeSwitch();

    const toggle = screen.getByRole("switch", {
      name: "Тёмная тема",
    });

    await user.click(toggle);

    expect(useThemeStore.getState().theme).toBe(Theme.Light);
    expect(document.documentElement.dataset.theme).toBe(Theme.Light);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe(Theme.Light);
    expect(toggle).not.toBeChecked();
  });
});
