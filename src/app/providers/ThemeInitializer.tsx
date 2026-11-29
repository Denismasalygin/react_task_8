"use client";

import { useEffect } from "react";
import { useThemeStore } from "@/features/theme-switcher/model/theme.store";

export default function ThemeInitializer() {
    const syncTheme = useThemeStore((state) => state.syncTheme);

    useEffect(() => {
        syncTheme();
    }, [syncTheme]);

    return null;
}
