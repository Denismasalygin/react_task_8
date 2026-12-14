"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Avatar,
  Box,
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { CloudUploadOutlined, Close, Logout } from "@mui/icons-material";

import { getAvatarUrl } from "@/shared/lib/getAvatarUrl";
import { logout as logoutRequest } from "@/features/auth/api/logout.api";
import { useAuthStore } from "@/features/auth/model/auth.store";

import { useProfileEdit } from "../model/useProfileEdit";
import type { ProfileEditFormProps } from "../model/profileEdit.types";

import styles from "./profileEditForm.module.css";

export function ProfileEditForm({ userId, isEditable }: ProfileEditFormProps) {
  const t = useTranslations("Profile");
  const router = useRouter();

  const currentUser = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.logout);

  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const {
    firstName,
    lastName,
    departmentId,
    positionId,
    departments,
    positions,
    avatar,
    avatarError,
    saveError,
    isSaving,
    fullName,
    email,
    memberSince,
    setFirstName,
    setLastName,
    setDepartmentId,
    setPositionId,
    handleAvatarChange,
    handleUpdate,
  } = useProfileEdit(userId);

  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  const avatarUrl = getAvatarUrl(avatar);
  const isOwnProfile = currentUser?.id === userId;

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setLogoutError("");

    try {
      await logoutRequest();
      clearAuth();
      router.replace("/auth/login");
    } catch (error) {
      console.error("Logout failed:", error);
      setLogoutError("Не удалось выйти из аккаунта. Попробуйте ещё раз.");
      setIsLoggingOut(false);
    }
  };

  return (
    <Box className={styles.form}>
      <Stack className={styles.profileInfo}>
        <Box className={styles.profileHeader}>
          <Stack className={styles.avatarUploadSection}>
            <Avatar src={avatarUrl ?? undefined} className={styles.avatar}>
              {!avatarUrl && initials}
            </Avatar>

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
                  onChange={handleAvatarChange}
                  disabled={!isEditable}
                />
              </Button>

              <Typography className={styles.fileHint}>{t("fileHint")}</Typography>

              <Box className={styles.errorContainer}>
                {avatarError && (
                  <Box className={styles.errorMessage}>
                    <Close className={styles.errorIcon} />
                    <Typography className={styles.avatarError}>{avatarError}</Typography>
                  </Box>
                )}
              </Box>
            </Stack>
          </Stack>

          {isOwnProfile && (
            <IconButton
              onClick={handleLogout}
              disabled={isLoggingOut}
              className={styles.logoutButton}
              aria-label="Выйти из аккаунта"
              title="Выйти из аккаунта"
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

      <Box className={styles.fieldsGrid}>
        <TextField
          className={styles.field}
          label={t("firstName")}
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          fullWidth
          slotProps={{ input: { readOnly: !isEditable } }}
        />

        <TextField
          className={styles.field}
          label={t("lastName")}
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
          fullWidth
          slotProps={{ input: { readOnly: !isEditable } }}
        />

        <FormControl fullWidth className={styles.field}>
          <InputLabel id="department-label">{t("department")}</InputLabel>

          <Select
            labelId="department-label"
            value={departmentId}
            label={t("department")}
            onChange={(event) => setDepartmentId(event.target.value)}
            disabled={!isEditable}
          >
            {departments.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl fullWidth className={styles.field}>
          <InputLabel id="position-label">{t("position")}</InputLabel>

          <Select
            labelId="position-label"
            value={positionId}
            label={t("position")}
            onChange={(event) => setPositionId(event.target.value)}
            disabled={!isEditable}
          >
            {positions.map((item) => (
              <MenuItem key={item.id} value={item.id}>
                {item.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {saveError && <Typography className={styles.avatarError}>{saveError}</Typography>}
      {logoutError && <Typography className={styles.avatarError}>{logoutError}</Typography>}

      {isEditable && (
        <Button
          variant="contained"
          onClick={handleUpdate}
          disabled={isSaving}
          className={styles.updateButton}
        >
          {isSaving ? t("saving") : t("update")}
        </Button>
      )}
    </Box>
  );
}
