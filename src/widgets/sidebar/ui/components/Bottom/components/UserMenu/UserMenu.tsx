"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

import { Avatar, Menu, MenuItem, ListItemIcon, ListItemText } from "@mui/material";

import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

import { useAuthStore } from "@/features/auth/model/auth.store";
import { logout as logoutApi } from "@/features/auth/api/logout.api";
import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";

import type { UserMenuProps } from "./UserMenuProps.types";
import styles from "../../../../Sidebar.module.scss";

export default function UserMenu({ collapsed }: UserMenuProps) {
  const locale = useLocale();
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.logout);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const isOpen = Boolean(anchorEl);

  const fullName = user?.profile?.full_name || user?.email || "Profile";

  const initials = user?.profile
    ? `${user.profile.first_name.charAt(0)}${user.profile.last_name.charAt(0)}`
    : (user?.email?.charAt(0).toUpperCase() ?? "P");

  const avatarUrl = getAvatarUrl(user?.profile?.avatar ?? null);

  const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSettings = () => {
    handleClose();
    router.push(`/${locale}/settings`);
  };

  const handleLogout = async () => {
    handleClose();

    try {
      await logoutApi();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      clearAuth();
      router.replace(`/${locale}/auth/login`);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        className={`${styles.profile} ${collapsed ? styles.profileCollapsed : ""}`}
        aria-label={fullName}
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        <Avatar src={avatarUrl ?? undefined} className={styles.avatar}>
          {initials}
        </Avatar>

        {!collapsed && <span className={styles.profileLabel}>{fullName}</span>}
      </button>

      <Menu
        anchorEl={anchorEl}
        open={isOpen}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <MenuItem onClick={handleSettings}>
          <ListItemIcon>
            <SettingsOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Settings</ListItemText>
        </MenuItem>

        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutOutlinedIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
}
