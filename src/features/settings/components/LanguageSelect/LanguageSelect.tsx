"use client";

import { FormControl, InputLabel, MenuItem, Select } from "@mui/material";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/locale.enum";
import { SETTINGS_SELECT_WIDTH } from "../../ui/styles/settingsSelect.styles";

export default function LanguageSelect() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("LanguageSwitcher");
  const settingsT = useTranslations("Settings");

  const handleChange = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale as Locale });
  };

  return (
    <FormControl size="small" sx={{ width: SETTINGS_SELECT_WIDTH }}>
      <InputLabel id="language-select-label">{settingsT("language")}</InputLabel>

      <Select
        labelId="language-select-label"
        id="language-select"
        value={locale}
        label={settingsT("language")}
        onChange={(event) => handleChange(event.target.value)}
      >
        <MenuItem value="ru">{t("ru")}</MenuItem>
        <MenuItem value="en">{t("en")}</MenuItem>
      </Select>
    </FormControl>
  );
}
