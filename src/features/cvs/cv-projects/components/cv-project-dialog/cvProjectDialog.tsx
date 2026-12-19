"use client";

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  TextField,
} from "@mui/material";
import { Alert } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useLocale, useTranslations } from "next-intl";

import { useCvProjectDialog } from "../../model/useCvProjectDialog";
import {
  formatStoredDate,
  getDatePlaceholder,
  getDateSeparator,
} from "../../model/cv-projects.utils";
import { INITIAL_CV_PROJECT_FORM } from "../../model/cv-projects.constants";

import type { CvProjectDialogProps, CvProjectFormValues } from "../../model/cv-projects.type";

import styles from "./cvProjectDialog.module.css";

export function CvProjectDialog({
  open,
  mode,
  availableProjects,
  project,
  onClose,
  onSubmit,
}: CvProjectDialogProps) {
  const t = useTranslations("cvs");
  const locale = useLocale();

  const separator = getDateSeparator();
  const datePlaceholder = getDatePlaceholder();
  const isUpdate = mode === "update";

  const initialValues: CvProjectFormValues =
    isUpdate && project
      ? {
          projectId: project.projectId,
          startDate: formatStoredDate(project.startDate, separator),
          endDate: formatStoredDate(project.endDate, separator),
          responsibilities: project.responsibilities.join("\n"),
        }
      : INITIAL_CV_PROJECT_FORM;

  const { form, validation, handlers } = useCvProjectDialog({
    locale,
    initialValues,
    onSubmit,
    onClose,
  });

  const { values, isSubmitDisabled } = form;
  const { isStartDateInvalid, isEndDateInvalid, isEndDateBeforeStart } = validation;
  const { handleChange, handleDateChange, handleClose, handleSubmit } = handlers;

  const selectedProject =
    project?.project ?? availableProjects.find((item) => item.id === values.projectId);

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="md" className={styles.dialog}>
      <DialogTitle className={styles.title}>
        {isUpdate ? t("update") : t("addProject")}

        <IconButton onClick={handleClose} aria-label={t("cancel")} className={styles.closeButton}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent className={styles.content}>
        <div className={styles.twoColumns}>
          {isUpdate ? (
            <TextField
              fullWidth
              label={t("project")}
              value={selectedProject?.name ?? ""}
              className={styles.field}
              slotProps={{ input: { readOnly: true } }}
            />
          ) : (
            <TextField
              select
              fullWidth
              label={t("project")}
              value={values.projectId}
              onChange={(event) => {
                const chosen = availableProjects.find((item) => item.id === event.target.value);
                handleChange("projectId", event.target.value);
                handleChange("startDate", formatStoredDate(chosen?.start_date ?? null, separator));
                handleChange("endDate", "");
              }}
              className={styles.field}
            >
              {availableProjects.map((item) => (
                <MenuItem key={item.id} value={item.id}>
                  {item.name}
                </MenuItem>
              ))}
            </TextField>
          )}

          <TextField
            fullWidth
            label={t("domain")}
            value={selectedProject?.domain ?? ""}
            className={styles.field}
            slotProps={{ input: { readOnly: true } }}
          />
        </div>

        <div className={styles.twoColumns}>
          <TextField
            fullWidth
            label={t("startDate")}
            value={values.startDate}
            onChange={(event) => handleDateChange("startDate", event.target.value)}
            placeholder={datePlaceholder}
            error={isStartDateInvalid}
            helperText={
              isStartDateInvalid
                ? t("invalidDateError")
                : !values.startDate
                  ? t("dateRequired")
                  : " "
            }
            className={styles.field}
            slotProps={{ htmlInput: { maxLength: 10 } }}
          />

          <TextField
            fullWidth
            label={t("endDate")}
            value={values.endDate}
            onChange={(event) => handleDateChange("endDate", event.target.value)}
            placeholder={datePlaceholder}
            error={isEndDateInvalid}
            helperText={
              isEndDateInvalid
                ? isEndDateBeforeStart
                  ? t("endDateError")
                  : t("invalidDateError")
                : " "
            }
            className={styles.field}
            slotProps={{ htmlInput: { maxLength: 10 } }}
          />
        </div>

        <TextField
          fullWidth
          multiline
          minRows={3}
          label={t("description")}
          value={selectedProject?.description ?? ""}
          className={styles.field}
          slotProps={{ input: { readOnly: true } }}
        />

        <TextField
          fullWidth
          multiline
          label={t("environment")}
          value={selectedProject?.environment.map((skill) => skill.name).join(", ") ?? ""}
          className={styles.field}
          slotProps={{ input: { readOnly: true } }}
        />
        <TextField
          fullWidth
          multiline
          minRows={2}
          label={t("responsibilities")}
          value={values.responsibilities}
          onChange={(event) => handleChange("responsibilities", event.target.value)}
          className={styles.field}
        />
      </DialogContent>

      {form.saveError && <Alert severity="error">{form.saveError}</Alert>}
      <DialogActions className={styles.actions}>
        <Button onClick={handleClose} className={styles.cancelButton}>
          {t("cancel")}
        </Button>

        <Button onClick={handleSubmit} disabled={isSubmitDisabled} className={styles.submitButton}>
          {isUpdate ? t("update") : t("add")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
