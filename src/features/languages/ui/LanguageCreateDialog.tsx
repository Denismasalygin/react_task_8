"use client";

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

import { useTranslations } from "next-intl";

import styles from "./languageCatalogSection.module.css";

import type { LanguageCreateDialogProps } from "./LanguageCreateDialog.type";
export function LanguageCreateDialog({ form, create }: LanguageCreateDialogProps) {
  const t = useTranslations("Languages");
  const { isAddDialogOpen, languageName, nativeName, iso2 } = form.state;
  const { canAdd } = form.validation;
  const isSaving = create.isSaving;
  return (
    <Dialog
      open={isAddDialogOpen}
      onClose={() => {
        if (!isSaving) {
          form.handlers.handleCloseAddDialog();
        }
      }}
      fullWidth
      maxWidth="xs"
      classes={{ paper: styles.dialog }}
    >
      <DialogTitle className={styles.dialogTitle}>{t("add")}</DialogTitle>

      <DialogContent>
        <Box className={styles.dialogContent}>
          <TextField
            fullWidth
            label={t("language")}
            value={languageName}
            onChange={(event) => form.handlers.setLanguageName(event.target.value)}
          />

          <TextField
            fullWidth
            label={t("nativeName")}
            value={nativeName}
            onChange={(event) => form.handlers.setNativeName(event.target.value)}
          />

          <TextField
            fullWidth
            label={t("iso2")}
            value={iso2}
            onChange={(event) =>
              form.handlers.setIso2(event.target.value.replace(/[^a-z]/gi, "").slice(0, 2))
            }
            slotProps={{
              htmlInput: {
                maxLength: 2,
              },
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions className={styles.modalActions}>
        <Button
          variant="outlined"
          onClick={form.handlers.handleCloseAddDialog}
          disabled={isSaving}
          className={styles.cancelButton}
        >
          {t("cancel")}
        </Button>

        <Button
          variant="contained"
          onClick={create.handleAddLanguage}
          disabled={!canAdd || isSaving}
          className={styles.confirmButton}
        >
          {isSaving ? <CircularProgress size={20} color="inherit" /> : t("confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
