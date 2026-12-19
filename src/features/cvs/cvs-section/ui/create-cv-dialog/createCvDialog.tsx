"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

import type { CvCreateDialogProps } from "../../model/cvs.type";

import styles from "./createCvDialog.module.css";

export function CreateCvDialog({ open, onClose, onSubmit }: CvCreateDialogProps) {
  const t = useTranslations("cvs");

  const [name, setName] = useState("");
  const [education, setEducation] = useState("");
  const [description, setDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    if (isSubmitting) return;

    setName("");
    setEducation("");
    setDescription("");
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const saved = await onSubmit({
        name: name.trim(),
        education: education.trim(),
        description: description.trim(),
      });

      if (!saved) return;
      setName("");
      setEducation("");
      setDescription("");
    } finally {
      setIsSubmitting(false);
    }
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
            disabled={isSubmitting}
            className={styles.textField}
          />

          <TextField
            label={t("education")}
            value={education}
            onChange={(event) => setEducation(event.target.value)}
            fullWidth
            disabled={isSubmitting}
            className={styles.textField}
          />

          <TextField
            label={t("description")}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            multiline
            minRows={4}
            fullWidth
            disabled={isSubmitting}
            className={styles.descriptionField}
          />
        </DialogContent>

        <DialogActions className={styles.dialogActions}>
          <Button
            variant="outlined"
            onClick={handleClose}
            disabled={isSubmitting}
            className={styles.cancelButton}
          >
            {t("cancel")}
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={!name.trim() || isSubmitting}
            className={styles.confirmButton}
          >
            {isSubmitting ? <CircularProgress size={20} color="inherit" /> : t("create")}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
