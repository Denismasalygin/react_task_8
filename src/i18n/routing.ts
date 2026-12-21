import { defineRouting } from "next-intl/routing";
import { Locale } from "./locale.type";
import { SUPPORTED_LOCALES } from "./supported-locales";

export const LOCALE_PREFERENCE_COOKIE = "app-locale";

export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: Locale.Ru,
  localePrefix: "always",
  localeDetection: false,
});
