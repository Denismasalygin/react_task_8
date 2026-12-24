"use client";

import { useEffect } from "react";

import { DARK_THEME_QUERY } from "@/features/theme-switcher/model/constants";
import { Theme } from "@/features/theme-switcher/model/theme.type";
import { applyTheme } from "@/features/theme-switcher/model/utils/applyTheme";
import { useThemeStore } from "@/features/theme-switcher/model/theme.store";

export default function ThemeInitializer() {
  const syncTheme = useThemeStore((state) => state.syncTheme);

  useEffect(() => {
    syncTheme();

    const systemTheme = window.matchMedia?.(DARK_THEME_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (useThemeStore.getState().preference !== "system") return;
      const theme = event.matches ? Theme.Dark : Theme.Light;
      applyTheme(theme);
      useThemeStore.setState({ theme });
    };

    systemTheme?.addEventListener("change", onChange);
    return () => systemTheme?.removeEventListener("change", onChange);
  }, [syncTheme]);

  return null;
}
