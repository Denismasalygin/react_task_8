"use client";

import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import { useTranslations } from "next-intl";

import type { EmployeeDeleteDialogProps } from "./EmployeeDeleteDialog.type";
import buttonStyles from "./EmployeesTable.module.scss";
export function EmployeeDeleteDialog({
  email,
  busy: isDeleting,
  error: deleteError,
  onClose: handleCloseDeleteDialog,
  onConfirm: handleDeleteEmployee,
}: EmployeeDeleteDialogProps) {
  const t = useTranslations("Employees");
  return (
    <Dialog
      open
      onClose={handleCloseDeleteDialog}
      fullWidth
      maxWidth="sm"
      classes={{ paper: buttonStyles.deleteDialog }}
    >
      <DialogTitle className={buttonStyles.deleteDialogTitle}>
        {t("deleteTitle")}

        <IconButton
          onClick={handleCloseDeleteDialog}
          disabled={isDeleting}
          className={buttonStyles.closeDeleteDialog}
          aria-label={t("cancel")}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent className={buttonStyles.deleteDialogContent}>
        <DialogContentText className={buttonStyles.deleteDialogText}>
          {t("deleteConfirmation", {
            email,
          })}
        </DialogContentText>

        {deleteError && <Box className={buttonStyles.deleteError}>{deleteError}</Box>}
      </DialogContent>

      <DialogActions className={buttonStyles.deleteDialogActions}>
        <Button
          onClick={handleCloseDeleteDialog}
          disabled={isDeleting}
          className={buttonStyles.cancelDeleteButton}
        >
          {t("cancel")}
        </Button>

        <Button
          onClick={handleDeleteEmployee}
          disabled={isDeleting}
          className={buttonStyles.confirmDeleteButton}
        >
          {isDeleting ? <CircularProgress size={20} /> : t("delete")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
