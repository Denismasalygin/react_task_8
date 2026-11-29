import {Theme} from "@/features/theme-switcher/model/themeType.types";

export interface ThemeState {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    syncTheme: () => void;
}
