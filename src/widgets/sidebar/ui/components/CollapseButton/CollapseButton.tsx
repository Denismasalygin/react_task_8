"use client";

import clsx from "clsx";
import { useTranslations } from "next-intl";
import { ChevronIcon } from "@/shared/ui/icons";
import styles from "../../Sidebar.module.scss";
import type { CollapseButtonProps } from "@/widgets/sidebar/ui/components/CollapseButton/CollapseButtonProps.types";

export default function CollapseButton({ collapsed, onToggle }: CollapseButtonProps) {
  const t = useTranslations("Sidebar");

  const collapseLabel = collapsed ? t("expand") : t("collapse");

  return (
    <button
      type="button"
      className={styles.collapseButton}
      onClick={onToggle}
      aria-label={collapseLabel}
      aria-expanded={!collapsed}
    >
      <ChevronIcon
        className={clsx(styles.chevron, {
          [styles.chevronCollapsed]: collapsed,
        })}
        aria-hidden="true"
        focusable="false"
      />
    </button>
  );
}
