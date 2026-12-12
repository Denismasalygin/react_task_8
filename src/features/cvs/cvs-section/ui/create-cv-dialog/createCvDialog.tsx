"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

import type { CvCreateDialogProps } from "../../model/cvs.types";

import styles from "./createCvDialog.module.css";

export function CreateCvDialog({ open, onClose, onSubmit }: CvCreateDialogProps) {
  const t = useTranslations("cvs");

  const [name, setName] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");

  const handleClose = () => {
    setName("");
    setEducation("");
    setDescription("");
    onClose();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      education: education.trim(),
      description: description.trim(),
    });

    setName("");
    setEducation("");
    setDescription("");
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      classes={{ paper: styles.dialog }}
    >
      <DialogTitle className={styles.dialogTitle}>{t("createTitle")}</DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent className={styles.dialogContent}>
          <TextField
            label={t("name")}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            fullWidth
            className={styles.textField}
          />

          <TextField
            label={t("education")}
            value={education}
            onChange={(event) => setEducation(event.target.value)}
            fullWidth
            className={styles.textField}
          />

          <TextField
            label={t("description")}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            multiline
            minRows={4}
            fullWidth
            className={styles.descriptionField}
          />
        </DialogContent>

        <DialogActions className={styles.dialogActions}>
          <Button variant="outlined" onClick={handleClose} className={styles.cancelButton}>
            {t("cancel")}
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={!name.trim()}
            className={styles.confirmButton}
          >
            {t("create")}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
