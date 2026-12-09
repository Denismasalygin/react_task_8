import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Roboto } from "next/font/google";
import type { CSSProperties } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { Sidebar, SwipeNavigation } from "@/widgets/sidebar";
import type { LocaleLayoutProps } from "./types/LocaleLayoutProps.types";
import { getLocaleMetadata } from "./metadata";
import Providers from "../providers/Providers";
import ThemeScript from "../providers/ThemeScript";
import styles from "./layout.module.scss";
import "../globals.scss";

const roboto = Roboto({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

const fontStyles = {
  "--font-family-roboto": roboto.style.fontFamily,
} as CSSProperties;

export async function generateMetadata({
  params,
}: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
  const { locale } = await params;
  return getLocaleMetadata(locale);
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} style={fontStyles} suppressHydrationWarning>
      <body>
        <ThemeScript />

        <NextIntlClientProvider>
          <AppRouterCacheProvider options={{ enableCssLayer: true }}>
            <Providers>
              <div className={styles.app}>
                <Sidebar />

                <SwipeNavigation className={styles.content}>{children}</SwipeNavigation>
              </div>
            </Providers>
          </AppRouterCacheProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
