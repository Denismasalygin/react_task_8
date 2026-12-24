export enum Theme {
  Light = "light",
  Dark = "dark",
}

export type ThemePreference = Theme | "system";

export interface ThemeState {
  theme: Theme;
  preference: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
  syncTheme: () => void;
}
