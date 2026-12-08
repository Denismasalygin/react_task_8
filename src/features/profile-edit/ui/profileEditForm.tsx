"use client";

import {
  Avatar,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { CloudUploadOutlined, Close } from "@mui/icons-material";

import { DEPARTMENTS, POSITIONS } from "../model/profileEdit.constants";
import { useProfileEdit } from "../model/useProfileEdit";
import type { ProfileEditFormProps } from "../model/profileEdit.types";

import styles from "./profileEditForm.module.css";

export function ProfileEditForm({ isEditable }: ProfileEditFormProps) {
  const {
    firstName,
    lastName,
    department,
    position,
    avatar,
    avatarError,
    setFirstName,
    setLastName,
    setDepartment,
    setPosition,
    handleAvatarChange,
    handleUpdate,
  } = useProfileEdit();

  return (
    <Box className={styles.form}>
      <Stack className={styles.profileInfo}>
        <Stack className={styles.avatarUploadSection}>
          <Avatar src={avatar ?? undefined} className={styles.avatar} />

          <Stack className={styles.uploadInfo}>
            <Button
              component="label"
              disabled={!isEditable}
              startIcon={<CloudUploadOutlined />}
              className={styles.uploadButton}
            >
              Upload avatar image
              <input
                hidden
                type="file"
                accept="image/png,image/jpeg,image/gif"
                onChange={handleAvatarChange}
                disabled={!isEditable}
              />
            </Button>

            <Typography className={styles.fileHint}>
              PNG, JPEG or GIF no more than 0.5 megabytes
            </Typography>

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

        <Typography variant="h5" className={styles.userName}>
          Konstantin Melnikov
        </Typography>

        <Typography className={styles.userEmail}>konstantin.melnikov@example.com</Typography>

        <Typography className={styles.memberSince}>Member since November 2026</Typography>
      </Stack>

      <Box className={styles.fieldsGrid}>
        <TextField
          className={styles.field}
          label="First name"
          value={firstName}
          onChange={(event) => setFirstName(event.target.value)}
          fullWidth
          slotProps={{ input: { readOnly: !isEditable } }}
        />

        <TextField
          className={styles.field}
          label="Last name"
          value={lastName}
          onChange={(event) => setLastName(event.target.value)}
          fullWidth
          slotProps={{ input: { readOnly: !isEditable } }}
        />

        {isEditable ? (
          <FormControl fullWidth className={styles.field}>
            <InputLabel id="department-label">Department</InputLabel>
            <Select
              labelId="department-label"
              value={department}
              label="Department"
              onChange={(event) => setDepartment(event.target.value)}
            >
              {DEPARTMENTS.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <TextField
            className={styles.field}
            label="Department"
            value={department}
            fullWidth
            slotProps={{ input: { readOnly: true } }}
          />
        )}

        {isEditable ? (
          <FormControl fullWidth className={styles.field}>
            <InputLabel id="position-label">Position</InputLabel>
            <Select
              labelId="position-label"
              value={position}
              label="Position"
              onChange={(event) => setPosition(event.target.value)}
            >
              {POSITIONS.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ) : (
          <TextField
            className={styles.field}
            label="Position"
            value={position}
            fullWidth
            slotProps={{ input: { readOnly: true } }}
          />
        )}
      </Box>

      {isEditable && (
        <Button variant="contained" onClick={handleUpdate} className={styles.updateButton}>
          Update
        </Button>
      )}
    </Box>
  );
}
