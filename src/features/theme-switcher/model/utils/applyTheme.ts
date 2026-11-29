import {Theme} from "@/features/theme-switcher/model/themeType.types";

export function applyTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
}
