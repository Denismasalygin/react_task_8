"use client";

import { useState } from "react";
import type { ChangeEvent } from "react";

import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

import { useTranslations } from "next-intl";

import type { ProjectDialogProps, ProjectFormValues } from "../../model/projects.types";

import styles from "./projectDialog.module.css";

const INITIAL_VALUES: ProjectFormValues = {
  name: "",
  internal_name: "",
  domain: "",
  start_date: "",
  end_date: "",
  description: "",
};

export function ProjectDialog(props: ProjectDialogProps) {
  const { open, onClose } = props;

  if (!open) return null;

  return (
    <ProjectDialogForm
      key={`${props.mode}-${props.project?.id ?? "new"}`}
      {...props}
      onClose={onClose}
    />
  );
}

function ProjectDialogForm({ mode, project, onClose, onSubmit }: ProjectDialogProps) {
  const t = useTranslations("Projects");

  const [values, setValues] = useState<ProjectFormValues>(() => {
    if (mode === "update" && project) {
      return {
        name: project.name,
        internal_name: project.internal_name,
        domain: project.domain,
        start_date: project.start_date.slice(0, 10),
        end_date: project.end_date?.slice(0, 10) ?? "",
        description: project.description,
      };
    }

    return INITIAL_VALUES;
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange =
    (field: keyof ProjectFormValues) => (event: ChangeEvent<HTMLInputElement>) => {
      setValues((previous) => ({
        ...previous,
        [field]: event.target.value,
      }));
    };

  const isEndDateValid =
    !values.end_date || !values.start_date || values.end_date >= values.start_date;

  const isValid =
    Boolean(values.name.trim()) &&
    Boolean(values.internal_name.trim()) &&
    Boolean(values.domain.trim()) &&
    Boolean(values.start_date) &&
    Boolean(values.description.trim()) &&
    isEndDateValid;

  const handleSubmit = async () => {
    if (!isValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      classes={{ paper: styles.dialog }}
    >
      <DialogTitle className={styles.dialogTitle}>
        {mode === "create" ? t("addProject") : t("editProject")}
      </DialogTitle>

      <DialogContent className={styles.dialogContent}>
        <TextField
          fullWidth
          required
          label={t("name")}
          value={values.name}
          onChange={handleChange("name")}
          disabled={isSubmitting}
          className={styles.dialogField}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />

        <TextField
          fullWidth
          required
          label={t("internalName")}
          value={values.internal_name}
          onChange={handleChange("internal_name")}
          disabled={isSubmitting}
          className={styles.dialogField}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />

        <TextField
          fullWidth
          required
          label={t("domain")}
          value={values.domain}
          onChange={handleChange("domain")}
          disabled={isSubmitting}
          className={styles.dialogField}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />

        <TextField
          fullWidth
          required
          type="date"
          label={t("startDate")}
          value={values.start_date}
          onChange={handleChange("start_date")}
          disabled={isSubmitting}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
            htmlInput: {
              max: values.end_date || undefined,
            },
          }}
          className={styles.dialogField}
        />

        <TextField
          fullWidth
          type="date"
          label={t("endDate")}
          value={values.end_date}
          onChange={handleChange("end_date")}
          disabled={isSubmitting}
          error={!isEndDateValid}
          helperText={!isEndDateValid ? t("invalidEndDate") : ""}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
            htmlInput: {
              min: values.start_date || undefined,
            },
          }}
          className={styles.dialogField}
        />

        <TextField
          fullWidth
          required
          multiline
          minRows={4}
          label={t("description")}
          value={values.description}
          onChange={handleChange("description")}
          disabled={isSubmitting}
          className={styles.dialogField}
          slotProps={{
            inputLabel: {
              shrink: true,
            },
          }}
        />
      </DialogContent>

      <DialogActions className={styles.modalActions}>
        <Button
          variant="outlined"
          onClick={onClose}
          disabled={isSubmitting}
          className={styles.cancelButton}
        >
          {t("cancel")}
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!isValid || isSubmitting}
          className={styles.confirmButton}
        >
          {isSubmitting ? (
            <CircularProgress size={20} color="inherit" />
          ) : mode === "create" ? (
            t("confirm")
          ) : (
            t("update")
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
