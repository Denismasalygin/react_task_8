"use client";

import clsx from "clsx";
import { useRouter } from "@/i18n/navigation";
import { APP_ROUTES, getUserProfilePath } from "@/shared/constants/app-routes";

import { Avatar } from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";
import LanguageSwitcher from "@/features/language-switcher/ui/LanguageSwitcher";
import ThemeSwitch from "@/features/theme-switcher/ui/ThemeSwitch";

import type { BottomProps } from "./BottomProps.type";
import styles from "../../Sidebar.module.scss";

export default function Bottom({ collapsed }: BottomProps) {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);

  const fullName = user?.profile?.full_name || user?.email || "Profile";

  const initials = user?.profile
    ? `${user.profile.first_name.charAt(0)}${user.profile.last_name.charAt(0)}`
    : (user?.email?.charAt(0).toUpperCase() ?? "P");

  const avatarUrl = getAvatarUrl(user?.profile?.avatar ?? null);

  const handleProfileClick = () => {
    if (user) {
      router.push(getUserProfilePath(user.id));
      return;
    }

    router.push(APP_ROUTES.login);
  };

  return (
    <div className={styles.bottom}>
      <div className={styles.themeControl}>
        <ThemeSwitch />
      </div>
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

        <span className={styles.profileLabel}>{fullName}</span>
      </button>
    </div>
  );
}
