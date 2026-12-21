export enum Theme {
  System = "system",
  Light = "light",
  Dark = "dark",
}

export interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  syncTheme: () => void;
}
