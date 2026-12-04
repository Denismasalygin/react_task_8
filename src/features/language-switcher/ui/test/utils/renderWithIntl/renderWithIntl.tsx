import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { Locale } from "@/i18n/locale.enum";
import { testMessages } from "@/features/language-switcher/ui/test/messages";
import type { RenderWithIntlOptions } from "@/features/language-switcher/ui/test/utils/renderWithIntl/RenderWithIntlOptions";

export function renderWithIntl(component: ReactElement, options: RenderWithIntlOptions = {}) {
  const locale = options.locale ?? Locale.Ru;
  const messages = options.messages ?? testMessages[locale];

  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {component}
    </NextIntlClientProvider>,
  );
}
