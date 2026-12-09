"use client";

import { Button } from "@mui/material";
import { useTranslations } from "next-intl";
import clsx from "clsx";
import useLanguageSwitcher from "../hooks/useLanguageSwitcher";
import type { LanguageSwitcherProps } from "./LanguageSwitcherProps.types";
import styles from "./LanguageSwitcher.module.scss";

export default function LanguageSwitcher({ collapsed }: LanguageSwitcherProps) {
  const { locale, handleToggle } = useLanguageSwitcher();
  const t = useTranslations("LanguageSwitcher");

  return (
    <Button
      className={clsx(styles.trigger, {
        [styles.triggerCollapsed]: collapsed,
      })}
      onClick={handleToggle}
      aria-label={`${t("label")}: ${t(locale)}`}
      title={t(locale)}
    >
      <span className={styles.badge}>{locale.toUpperCase()}</span>

      <span
        className={clsx(styles.label, {
          [styles.labelHidden]: collapsed,
        })}
      >
        {t(locale)}
      </span>
    </Button>
  );
}
