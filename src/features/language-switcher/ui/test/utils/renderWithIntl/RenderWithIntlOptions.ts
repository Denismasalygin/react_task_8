import { IntlMessages } from "@/features/language-switcher/ui/test/utils/renderWithIntl/IntlMessages";
import type { Locale } from "@/i18n/locale.enum";

export interface RenderWithIntlOptions {
  locale?: Locale;
  messages?: IntlMessages;
}
