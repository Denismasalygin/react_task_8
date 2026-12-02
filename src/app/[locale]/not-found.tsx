"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { SUPPORTED_LOCALES } from "@/i18n/supported-locales";
import { LOCALE_NAMES } from "@/i18n/locale-names";
import styles from "./not-found.module.scss";

export default function NotFound() {
  const t = useTranslations("NotFoundPage");
  const pathname = usePathname();

  return (
    <main className={styles.page}>
      <h1>{t("title")}</h1>

      <p>{t("description")}</p>

      <Link href="/employees" className={styles.homeLink}>
        {t("backHome")}
        <span aria-hidden="true">→</span>
      </Link>

      <p>{t("availableLanguages")}</p>

      <nav className={styles.localeLinks} aria-label={t("availableLanguages")}>
        {SUPPORTED_LOCALES.map((locale) => (
          <Link key={locale} href={pathname} locale={locale} className={styles.localeLink}>
            {LOCALE_NAMES[locale]}
          </Link>
        ))}
      </nav>
    </main>
  );
}
