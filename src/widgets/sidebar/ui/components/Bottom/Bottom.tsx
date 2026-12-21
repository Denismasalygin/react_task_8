"use client";

import LanguageSwitcher from "@/features/language-switcher/ui/LanguageSwitcher";
import UserMenu from "./components/UserMenu/UserMenu";
import type { BottomProps } from "./BottomProps.types";
import styles from "../../Sidebar.module.scss";

export default function Bottom({ collapsed }: BottomProps) {
  return (
    <div className={styles.bottom}>
      <LanguageSwitcher collapsed={collapsed} />
      <UserMenu collapsed={collapsed} />
    </div>
  );
}
