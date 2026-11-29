import {THEME_STORAGE_KEY} from "@/features/theme-switcher/model/constants";
import {Theme} from "@/features/theme-switcher/model/themeType.types";

export function saveTheme(theme: Theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {}
}
