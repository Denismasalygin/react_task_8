import type { ComponentProps } from "react";
import { NextIntlClientProvider } from "next-intl";

export type IntlMessages = NonNullable<ComponentProps<typeof NextIntlClientProvider>["messages"]>;
