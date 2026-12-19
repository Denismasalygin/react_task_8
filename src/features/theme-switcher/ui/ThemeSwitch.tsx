"use client";

import { useTranslations } from "next-intl";

import { Theme } from "../model/theme.type";
import { useThemeStore } from "../model/theme.store";
import ToggleSwitch from "@/shared/ui/ToggleSwitch/ToggleSwitch";

export default function ThemeSwitch() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);

  const t = useTranslations("ThemeSwitcher");

  return (
    <ToggleSwitch
      label={t("label")}
      checked={theme === Theme.Dark}
      onChange={(checked) => setTheme(checked ? Theme.Dark : Theme.Light)}
    />
  );
}
