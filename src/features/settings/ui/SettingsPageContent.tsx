"use client";

import { useTranslations } from "next-intl";
import styles from "./SettingsPageContent.module.scss";
import LanguageSelect from "../components/LanguageSelect/LanguageSelect";
import AppearanceSelect from "../components/AppearanceSelect/AppearanceSelect";

export function SettingsPageContent() {
  const t = useTranslations("Settings");

  return (
    <main className={styles.settings}>
      <h1 className={styles.title}>{t("title")}</h1>

      <div className={styles.selects}>
        <LanguageSelect />
        <AppearanceSelect />
      </div>
    </main>
  );
}
