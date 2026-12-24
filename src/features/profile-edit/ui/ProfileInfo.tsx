"use client";

import { useLocale, useTranslations } from "next-intl";
import { Avatar, Box, Button, IconButton, Stack, Typography } from "@mui/material";
import { CloudUploadOutlined, Close, Logout } from "@mui/icons-material";

import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";

import styles from "./profileEditForm.module.css";

import type { ProfileInfoProps } from "./ProfileInfo.type";
export function ProfileInfo({
  profileUser,
  firstName,
  lastName,
  avatar,
  avatarState,
  isEditable,
  isOwnProfile,
  isLoggingOut,
  handleLogout,
}: ProfileInfoProps) {
  const t = useTranslations("Profile");
  const locale = useLocale();
  const fullName = [firstName, lastName].filter(Boolean).join(" ") || profileUser?.email || "";

  const email = profileUser?.email ?? "";

  const memberSince = profileUser?.created_at
    ? new Date(profileUser.created_at).toLocaleDateString(locale === "ru" ? "ru-RU" : "en-US", {
        month: "long",
        year: "numeric",
      })
    : "";

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  const avatarUrl = getAvatarUrl(avatar);

  return (
    <Stack className={styles.profileInfo}>
      <Box className={styles.profileHeader}>
        <Stack className={styles.avatarUploadSection}>
          <Avatar src={avatarUrl ?? undefined} className={styles.avatar}>
            {!avatarUrl && initials}
          </Avatar>

          {isOwnProfile && isEditable && (
            <Stack className={styles.uploadInfo}>
              <Button
                component="label"
                disabled={!isEditable}
                startIcon={<CloudUploadOutlined />}
                className={styles.uploadButton}
              >
                {t("uploadAvatar")}

                <input
                  hidden
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={avatarState.handlers.handleAvatarChange}
                  disabled={!isEditable}
                />
              </Button>

              <Typography className={styles.fileHint}>{t("fileHint")}</Typography>

              <Box className={styles.errorContainer}>
                {avatarState.state.avatarError && (
                  <Box className={styles.errorMessage}>
                    <Close className={styles.errorIcon} />
                    <Typography className={styles.avatarError}>
                      {avatarState.state.avatarError}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Stack>
          )}
        </Stack>

        {isOwnProfile && (
          <IconButton
            onClick={handleLogout}
            disabled={isLoggingOut}
            className={styles.logoutButton}
            aria-label={t("signOut")}
            title={t("signOut")}
          >
            <Logout />
          </IconButton>
        )}
      </Box>

      <Typography variant="h5" className={styles.userName}>
        {fullName}
      </Typography>

      <Typography className={styles.userEmail}>{email}</Typography>

      {memberSince && (
        <Typography className={styles.memberSince}>
          {t("memberSince")} {memberSince}
        </Typography>
      )}
    </Stack>
  );
}
