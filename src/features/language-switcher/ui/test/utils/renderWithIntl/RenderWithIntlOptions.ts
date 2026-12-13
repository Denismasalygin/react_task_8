import type { IntlMessages } from "./IntlMessages";
import type { Locale } from "@/i18n/locale.enum";

export interface RenderWithIntlOptions {
  locale?: Locale;
  messages?: IntlMessages;
}
