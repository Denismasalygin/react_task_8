import type { ReactElement } from "react";
import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { testMessages } from "@/features/language-switcher/ui/test/messages";
import { RenderWithIntlOptions } from "@/features/language-switcher/ui/test/utils/renderWithIntl/RenderWithIntlOptions";

export function renderWithIntl(
  component: ReactElement,
  { locale = "ru", messages = testMessages }: RenderWithIntlOptions = {},
) {
  return render(
    <NextIntlClientProvider locale={locale} messages={messages}>
      {component}
    </NextIntlClientProvider>,
  );
}
