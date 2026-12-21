"use client";

import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useTranslations } from "next-intl";
import { Theme } from "@/features/theme-switcher/model/theme.types";
import { useThemeStore } from "@/features/theme-switcher/model/theme.store";
import {
  SETTINGS_SELECT_WIDTH,
  settingsSelectMenuStyles,
  settingsSelectStyles,
} from "../../ui/styles/settingsSelect.styles";

export default function AppearanceSelect() {
  const theme = useThemeStore((state) => state.theme);
  const setTheme = useThemeStore((state) => state.setTheme);
  const t = useTranslations("Settings");

  return (
    <FormControl size="small" sx={{ width: SETTINGS_SELECT_WIDTH }}>
      <InputLabel id="appearance-select-label">{t("appearance")}</InputLabel>

      <Select
        labelId="appearance-select-label"
        id="appearance-select"
        value={theme}
        label={t("appearance")}
        onChange={(event) => setTheme(event.target.value as Theme)}
      >
        <MenuItem value={Theme.System}>{t("deviceSettings")}</MenuItem>
        <MenuItem value={Theme.Light}>{t("light")}</MenuItem>
        <MenuItem value={Theme.Dark}>{t("dark")}</MenuItem>
      </Select>
    </FormControl>
  );
}
