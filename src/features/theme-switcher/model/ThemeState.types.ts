import { Theme } from "@/features/theme-switcher/model/theme.enum";

export interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  syncTheme: () => void;
}
