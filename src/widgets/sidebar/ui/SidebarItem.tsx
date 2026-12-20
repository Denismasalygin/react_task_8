"use client";

import { primaryLinks } from "../config/navigation";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import type { SidebarItemProps } from "./SidebarItemProps.type";
import styles from "./SidebarItem.module.scss";

export default function SidebarItem({ item, translationKey, collapsed }: SidebarItemProps) {
  const t = useTranslations("Navigation");
  const pathname = usePathname();

  const isActive =
    pathname === item.path ||
    (translationKey === "employees" && (pathname === "/users" || pathname.startsWith("/users/")));
  const label = t(translationKey);

  const Icon = item.icon;

  return (
    <Link
      href={item.path}
      className={clsx(styles.item, {
        [styles.active]: isActive,
        [styles.secondary]: !primaryLinks.has(translationKey),
      })}
      title={collapsed ? label : undefined}
      aria-label={label}
      aria-current={isActive ? "page" : undefined}
    >
      <Icon className={styles.icon} aria-hidden="true" focusable="false" />

      <span
        aria-hidden="true"
        className={clsx(styles.label, {
          [styles.labelCollapsed]: collapsed,
        })}
      >
        {label}
      </span>
    </Link>
  );
}
