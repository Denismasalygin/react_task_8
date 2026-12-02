import { defineRouting } from "next-intl/routing";
import { Locale } from "@/i18n/locale.enum";
import { SUPPORTED_LOCALES } from "@/i18n/supported-locales";

export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: Locale.Ru,
  localePrefix: "always",
  localeDetection: false,
});
