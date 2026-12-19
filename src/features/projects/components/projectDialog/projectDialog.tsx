"use client";

import { Autocomplete, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useProjectEnvironment } from "../../model/useProjectEnvironment";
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

import type { ProjectDialogProps } from "../../model/projects.type";

import styles from "./projectDialog.module.css";

import { useProjectForm } from "../../model/useProjectForm";
import { Alert } from "@mui/material";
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

  const { values, isSubmitting, handleChange, isEndDateValid, isValid, handleSubmit, failed } =
    useProjectForm({ mode, project, onSubmit });
  const { options, loading, error } = useProjectEnvironment();
  const disabled = !isValid || isSubmitting || loading || error;
  return (
    <Dialog
      open
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth={false}
      classes={{ paper: styles.dialog }}
      aria-labelledby="project-title"
    >
      <DialogTitle id="project-title" className={styles.title}>
        {t(mode === "create" ? "addProject" : "editProject")}
        <IconButton aria-label={t("cancel")} disabled={isSubmitting} onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent className={styles.content}>
        <form
          id="project-editor"
          className={styles.grid}
          onSubmit={(event) => {
            event.preventDefault();
            if (!disabled) void handleSubmit();
          }}
        >
          {failed && (
            <Alert className={styles.full} severity="error">
              {t("saveError")}
            </Alert>
          )}
          {(["name", "domain", "start_date", "end_date", "description"] as const).map((field) => {
            const date = field === "start_date" || field === "end_date";
            const description = field === "description";
            const invalid = field === "end_date" && !isEndDateValid;
            return (
              <TextField
                key={field}
                label={t(
                  field === "start_date" ? "startDate" : field === "end_date" ? "endDate" : field,
                )}
                type={date ? "date" : "text"}
                autoComplete="off"
                disabled={isSubmitting}
                className={description ? styles.full : undefined}
                multiline={description}
                rows={description ? 5 : undefined}
                value={values[field]}
                error={invalid}
                helperText={invalid ? t("invalidEndDate") : undefined}
                slotProps={date ? { inputLabel: { shrink: true } } : undefined}
                onChange={(event) => handleChange(field, event.target.value)}
              />
            );
          })}
          <Autocomplete
            multiple
            disableCloseOnSelect
            className={styles.full}
            options={options}
            loading={loading}
            loadingText={t("loadingSkills")}
            noOptionsText={t("noSkills")}
            disabled={error || loading || isSubmitting}
            getOptionKey={(option) => option.id}
            getOptionLabel={(option) => option.name}
            isOptionEqualToValue={(a, b) => a.id === b.id}
            value={options.filter((item) => values.skillIds.includes(item.id))}
            onChange={(_, items) =>
              handleChange(
                "skillIds",
                items.map((item) => item.id),
              )
            }
            renderInput={(params) => (
              <TextField
                {...params}
                label={t("environment")}
                error={error}
                helperText={error ? t("skillsError") : undefined}
              />
            )}
          />
        </form>
      </DialogContent>
      <DialogActions className={styles.actions}>
        <Button variant="outlined" color="inherit" disabled={isSubmitting} onClick={onClose}>
          {t("cancel")}
        </Button>
        <Button form="project-editor" type="submit" variant="contained" disabled={disabled}>
          {isSubmitting ? (
            <CircularProgress size={20} />
          ) : (
            t(mode === "create" ? "confirm" : "update")
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
