"use client";

import clsx from "clsx";
import { ChevronIcon } from "@/shared/ui/icons";
import styles from "../../Sidebar.module.scss";
import type { CollapseButtonProps } from "@/widgets/sidebar/ui/components/CollapseButton/CollapseButtonProps.types";

export default function CollapseButton({ collapsed, onToggle }: CollapseButtonProps) {
  const collapseLabel = collapsed ? "Развернуть меню" : "Свернуть меню";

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
