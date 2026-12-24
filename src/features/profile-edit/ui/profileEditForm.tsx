"use client";

import { useTranslations } from "next-intl";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";

import { useAuthStore } from "@/features/auth/model/auth.store";

import { useProfileDraft } from "../model/useProfileDraft";
import { useProfileAvatar } from "../model/useProfileAvatar";
import { useProfileSave } from "../model/useProfileSave";
import type { ProfileEditFormProps } from "../model/profileEdit.type";

import { useLogout } from "../model/useLogout";
import { ProfileInfo } from "./ProfileInfo";
import styles from "./profileEditForm.module.css";

export function ProfileEditForm({ userId, isEditable, profile }: ProfileEditFormProps) {
  const t = useTranslations("Profile");
  const employees = useTranslations("Employees");

  const currentUser = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const { handleLogout, isLoggingOut, logoutError } = useLogout();
  const isOwnProfile = currentUser?.id === userId;

  const draft = useProfileDraft();
  const avatarState = useProfileAvatar();

  const { profileUser, departments, positions } = profile.data;
  const { loadProfile } = profile.handlers;

  const firstName = draft.state.firstNameDraft ?? profileUser?.profile?.first_name ?? "";

  const lastName = draft.state.lastNameDraft ?? profileUser?.profile?.last_name ?? "";

  const departmentId = draft.state.departmentIdDraft ?? profileUser?.department?.id ?? "";

  const positionId = draft.state.positionIdDraft ?? profileUser?.position?.id ?? "";

  const email = draft.state.emailDraft ?? profileUser?.email ?? "";
  const avatar = avatarState.state.avatarPreview ?? profileUser?.profile?.avatar ?? null;
  const isDirty =
    Boolean(avatarState.state.avatarFile) ||
    email !== (profileUser?.email ?? "") ||
    firstName !== (profileUser?.profile?.first_name ?? "") ||
    lastName !== (profileUser?.profile?.last_name ?? "") ||
    departmentId !== (profileUser?.department?.id ?? "") ||
    positionId !== (profileUser?.position?.id ?? "");

  const { isSaving, saveError, handleUpdate } = useProfileSave({
    userId,
    isEditable,
    isOwnProfile,
    currentUser,
    profile: {
      profileUser,
      departments,
      positions,
      loadProfile,
    },
    form: {
      firstName,
      lastName,
      email,
      departmentId,
      positionId,
      avatarFile: avatarState.state.avatarFile,
    },
    actions: {
      setUser,
      resetDraft: draft.handlers.resetDraft,
      resetAvatar: avatarState.handlers.resetAvatar,
    },
  });

  return (
    <Box className={styles.form}>
      <ProfileInfo
        profileUser={profileUser}
        firstName={firstName}
        lastName={lastName}
        avatar={avatar}
        avatarState={avatarState}
        isEditable={isEditable}
        isOwnProfile={isOwnProfile}
        isLoggingOut={isLoggingOut}
        handleLogout={handleLogout}
      />
      <Box className={styles.fieldsGrid}>
        {isEditable && !isOwnProfile && (
          <TextField
            className={styles.field}
            label={t("email")}
            value={email}
            type="email"
            onChange={(event) => draft.handlers.setEmailDraft(event.target.value)}
            fullWidth
          />
        )}

        <TextField
          className={styles.field}
          label={t("firstName")}
          value={firstName}
          onChange={(event) => draft.handlers.setFirstNameDraft(event.target.value)}
          fullWidth
          slotProps={{ input: { readOnly: !isEditable } }}
        />

        <TextField
          className={styles.field}
          label={t("lastName")}
          value={lastName}
          onChange={(event) => draft.handlers.setLastNameDraft(event.target.value)}
          fullWidth
          slotProps={{ input: { readOnly: !isEditable } }}
        />

        {isEditable ? (
          <FormControl fullWidth className={styles.field}>
            <InputLabel shrink id="department-label">
              {t("department")}
            </InputLabel>

            <Select
              displayEmpty
              labelId="department-label"
              disabled={departments.length === 0}
              value={departmentId}
              label={t("department")}
              onChange={(event) => draft.handlers.setDepartmentIdDraft(event.target.value)}
            >
              <MenuItem value="">{employees("noDepartment")}</MenuItem>
              {departments.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <TextField
            fullWidth
            className={styles.field}
            label={t("department")}
            value={profileUser?.department?.name ?? "—"}
            slotProps={{ input: { readOnly: true } }}
          />
        )}

        {isEditable ? (
          <FormControl fullWidth className={styles.field}>
            <InputLabel shrink id="position-label">
              {t("position")}
            </InputLabel>

            <Select
              displayEmpty
              labelId="position-label"
              disabled={positions.length === 0}
              value={positionId}
              label={t("position")}
              onChange={(event) => draft.handlers.setPositionIdDraft(event.target.value)}
            >
              <MenuItem value="">{employees("noPosition")}</MenuItem>
              {positions.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <TextField
            fullWidth
            className={styles.field}
            label={t("position")}
            value={profileUser?.position?.name ?? "—"}
            slotProps={{ input: { readOnly: true } }}
          />
        )}
      </Box>

      {saveError && <Typography className={styles.avatarError}>{saveError}</Typography>}

      {logoutError && <Typography className={styles.avatarError}>{logoutError}</Typography>}

      {isEditable && (
        <Button
          variant="contained"
          onClick={handleUpdate}
          disabled={isSaving || !isDirty || !profileUser}
          className={styles.updateButton}
        >
          {isSaving ? t("saving") : t("update")}
        </Button>
      )}
    </Box>
  );
}
