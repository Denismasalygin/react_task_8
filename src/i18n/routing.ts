import { defineRouting } from "next-intl/routing";
import { Locale } from "./locale.enum";
import { SUPPORTED_LOCALES } from "./supported-locales";

export const routing = defineRouting({
  locales: SUPPORTED_LOCALES,
  defaultLocale: Locale.Ru,
  localePrefix: "always",
  localeDetection: false,
});
