"use client";

import clsx from "clsx";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

import { Avatar } from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";
import LanguageSwitcher from "@/features/language-switcher/ui/LanguageSwitcher";

import type { BottomProps } from "./BottomProps.types";
import styles from "../../Sidebar.module.scss";

export default function Bottom({ collapsed }: BottomProps) {
  const locale = useLocale();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);

  const fullName = user?.profile?.full_name || user?.email || "Profile";

  const initials = user?.profile
    ? `${user.profile.first_name.charAt(0)}${user.profile.last_name.charAt(0)}`
    : (user?.email?.charAt(0).toUpperCase() ?? "P");

  const avatarUrl = getAvatarUrl(user?.profile?.avatar ?? null);

  const handleProfileClick = () => {
    if (user) {
      router.push(`/${locale}/users/${user.id}/profile`);
      return;
    }

    router.push(`/${locale}/auth/login`);
  };

  return (
    <div className={styles.bottom}>
      <LanguageSwitcher collapsed={collapsed} />

      <button
        type="button"
        onClick={handleProfileClick}
        className={clsx(styles.profile, {
          [styles.profileCollapsed]: collapsed,
        })}
        aria-label={fullName}
      >
        <Avatar src={avatarUrl ?? undefined} className={styles.avatar}>
          {initials}
        </Avatar>

        {!collapsed && <span className={styles.profileLabel}>{fullName}</span>}
      </button>
    </div>
  );
}
