"use client";

import { useState } from "react";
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
import styles from "./profileEditForm.module.css";

interface ProfileEditFormProps {
  isEditable: boolean;
}

export function ProfileEditForm({ isEditable }: ProfileEditFormProps) {
  const [firstName, setFirstName] = useState("Konstantin");
  const [lastName, setLastName] = useState("Melnikov");
  const [department, setDepartment] = useState("Engineering");
  const [position, setPosition] = useState("Frontend Developer");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [avatarError, setAvatarError] = useState("");

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = ["image/png", "image/jpeg", "image/gif"];
    const maxSize = 500 * 1024;

    if (!allowedTypes.includes(file.type)) {
      setAvatarError("Only PNG, JPEG and GIF images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      setAvatarError("Image size must not exceed 500 KB.");
      event.target.value = "";
      return;
    }

    setAvatarError("");
    setAvatar(URL.createObjectURL(file));
  };

  const handleUpdate = () => {
    console.log({
      firstName,
      lastName,
      department,
      position,
      avatar,
    });
  };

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
              <MenuItem value="Engineering">Engineering</MenuItem>
              <MenuItem value="Design">Design</MenuItem>
              <MenuItem value="Human Resources">Human Resources</MenuItem>
              <MenuItem value="Marketing">Marketing</MenuItem>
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
              <MenuItem value="Frontend Developer">Frontend Developer</MenuItem>
              <MenuItem value="Backend Developer">Backend Developer</MenuItem>
              <MenuItem value="UI/UX Designer">UI/UX Designer</MenuItem>
              <MenuItem value="Project Manager">Project Manager</MenuItem>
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
