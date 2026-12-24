"use client";

import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { useTranslations } from "next-intl";

import { PROFICIENCY_OPTIONS } from "../model/languages.constants";
import { getLanguageTranslationKey } from "../model/languages.utils";

import styles from "./languagesSection.module.css";

import type { LanguageDialogProps } from "./LanguageDialog.type";

export function LanguageDialog({ form, save }: LanguageDialogProps) {
  const t = useTranslations("Languages");
  const { modalMode, languageName, selectedProficiency } = form.state;

  const { availableLanguages, editingLanguage } = form.data;

  const isUpdateChanged =
    modalMode === "update" &&
    editingLanguage !== undefined &&
    selectedProficiency !== editingLanguage.proficiency;

  const canConfirm =
    modalMode === "add"
      ? Boolean(
          languageName &&
          selectedProficiency &&
          availableLanguages.some((language) => language.name === languageName),
        )
      : Boolean(isUpdateChanged);

  const noLanguages = modalMode === "add" && availableLanguages.length === 0;
  return (
    <Dialog
      open={modalMode !== null}
      onClose={save.isSaving ? undefined : form.handlers.handleClose}
      fullWidth
      maxWidth="xs"
      classes={{ paper: styles.dialog }}
    >
      <DialogTitle className={styles.dialogTitle}>
        {modalMode === "add" ? t("add") : t("update")}
      </DialogTitle>

      <DialogContent>
        <Box className={styles.dialogContent}>
          <FormControl fullWidth>
            <InputLabel id="language-label" shrink={noLanguages || undefined}>
              {t("language")}
            </InputLabel>

            <Select
              labelId="language-label"
              value={languageName}
              label={t("language")}
              displayEmpty={noLanguages}
              renderValue={noLanguages ? () => t("noOptions") : undefined}
              disabled={noLanguages || modalMode === "update"}
              onChange={(event) => form.handlers.setLanguageName(event.target.value)}
            >
              {modalMode === "add" ? (
                availableLanguages.map((language) => {
                  const translationKey = getLanguageTranslationKey(language.name);

                  return (
                    <MenuItem key={language.id} value={language.name}>
                      {translationKey ? t(translationKey) : language.name}
                    </MenuItem>
                  );
                })
              ) : (
                <MenuItem value={languageName}>{languageName}</MenuItem>
              )}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel id="proficiency-label">{t("proficiency")}</InputLabel>

            <Select
              labelId="proficiency-label"
              disabled={noLanguages}
              value={selectedProficiency}
              label={t("proficiency")}
              onChange={(event) =>
                form.handlers.setSelectedProficiency(
                  event.target.value as typeof selectedProficiency,
                )
              }
            >
              {PROFICIENCY_OPTIONS.map((level) => (
                <MenuItem key={level} value={level}>
                  {level}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions className={styles.modalActions}>
        <Button
          variant="outlined"
          onClick={form.handlers.handleClose}
          className={styles.cancelButton}
          disabled={save.isSaving}
        >
          {t("cancel")}
        </Button>

        <Button
          variant="contained"
          onClick={save.handleConfirm}
          disabled={!canConfirm || save.isSaving}
          className={styles.confirmButton}
        >
          {t("confirm")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
