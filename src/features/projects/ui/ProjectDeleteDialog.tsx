"use client";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Typography,
} from "@mui/material";

import { useTranslations } from "next-intl";

import styles from "./projectCatalogSection.module.css";

import type { ProjectDeleteDialogProps } from "./ProjectDeleteDialog.type";
export function ProjectDeleteDialog({
  selectedProjects,
  isDeleteDialogOpen,
  handleCloseDeleteDialog,
  handleDeleteSelected,
  isDeleting,
}: ProjectDeleteDialogProps) {
  const t = useTranslations("Projects");

  return (
    <Dialog
      open={isDeleteDialogOpen}
      onClose={() => handleCloseDeleteDialog(isDeleting)}
      fullWidth
      maxWidth="sm"
      classes={{ paper: styles.dialog }}
    >
      <DialogTitle className={styles.dialogTitle}>{t("deleteProjectTitle")}</DialogTitle>

      <DialogContent>
        <Typography className={styles.deleteMessage}>
          {selectedProjects.length === 1
            ? t("deleteProjectMessage", {
                name: selectedProjects[0].name,
              })
            : t("deleteProjectsMessage", {
                count: selectedProjects.length,
              })}
        </Typography>

        <Box className={styles.deleteList}>
          {selectedProjects.map((project) => (
            <Typography key={project.id} className={styles.deleteItem}>
              • {project.name}
            </Typography>
          ))}
        </Box>
      </DialogContent>

      <DialogActions className={styles.modalActions}>
        <Button
          variant="outlined"
          onClick={() => handleCloseDeleteDialog(isDeleting)}
          disabled={isDeleting}
          className={styles.cancelButton}
        >
          {t("cancel")}
        </Button>

        <Button
          variant="contained"
          onClick={handleDeleteSelected}
          disabled={isDeleting}
          className={styles.confirmButton}
        >
          {isDeleting ? <CircularProgress size={20} color="inherit" /> : t("delete")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
