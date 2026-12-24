import type { IntlMessages } from "./IntlMessages.type";
import type { Locale } from "@/i18n/locale.type";

export interface RenderWithIntlOptions {
  locale?: Locale;
  messages?: IntlMessages;
}
