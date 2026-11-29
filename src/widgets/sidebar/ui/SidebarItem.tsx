"use client";

import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { SidebarItemProps } from "@/widgets/sidebar/ui/SidebarItemProps.types";
import styles from "./SidebarItem.module.scss";

export default function SidebarItem({ item, translationKey, collapsed }: SidebarItemProps) {
  const t = useTranslations("Navigation");
  const pathname = usePathname();

  const isActive = pathname === item.path;
  const label = t(translationKey);

  const Icon = item.icon;

  return (
      <Link
          href={item.path}
          className={clsx(styles.item, {
            [styles.active]: isActive,
          })}
          title={collapsed ? label : undefined}
          aria-label={label}
          aria-current={isActive ? "page" : undefined}
      >
        <Icon
            className={styles.icon}
            aria-hidden="true"
            focusable="false"
        />

        <span
            aria-hidden="true"
            className={clsx({
              [styles.labelCollapsed]: collapsed,
            })}
        >
        {label}
      </span>
      </Link>
  );
}
