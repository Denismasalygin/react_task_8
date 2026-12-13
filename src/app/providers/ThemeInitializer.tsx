"use client";

import { useEffect } from "react";
import { useLocale } from "next-intl";
import { useThemeStore } from "@/features/theme-switcher/model/theme.store";

export default function ThemeInitializer() {
  const locale = useLocale();
  const syncTheme = useThemeStore((state) => state.syncTheme);

  useEffect(() => {
    syncTheme();
  }, [syncTheme, locale]);

  return null;
}
