import type { Theme } from "./theme.enum";

export interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  syncTheme: () => void;
}
