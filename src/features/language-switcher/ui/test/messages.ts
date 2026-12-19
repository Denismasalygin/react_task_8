import { Locale } from "@/i18n/locale.type";
import type { IntlMessages } from "./utils/renderWithIntl/IntlMessages.type";

export const testMessages: Record<Locale, IntlMessages> = {
  [Locale.Ru]: {
    LanguageSwitcher: {
      label: "Язык",
      ru: "Русский",
      en: "Английский",
    },
    ThemeSwitcher: {
      label: "Тёмная тема",
    },
  },

  [Locale.En]: {
    LanguageSwitcher: {
      label: "Language",
      ru: "Russian",
      en: "English",
    },
    ThemeSwitcher: {
      label: "Dark theme",
    },
  },
};
