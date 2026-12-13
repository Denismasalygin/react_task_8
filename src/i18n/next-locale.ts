import { Locale } from "./locale.enum";

export const NEXT_LOCALE: Record<Locale, Locale> = {
  [Locale.Ru]: Locale.En,
  [Locale.En]: Locale.Ru,
};
