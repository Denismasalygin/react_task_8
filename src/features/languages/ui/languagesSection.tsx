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
  Typography,
} from "@mui/material";
import { useTranslations } from "next-intl";

import { PROFICIENCY_OPTIONS } from "../model/languages.constants";
import { getLanguageTranslationKey, getProficiencyClass } from "../model/languages.utils";
import { useLanguagesSection } from "../model/useLanguagesSection";
import type { LanguagesSectionProps } from "../model/languages.types";

import styles from "./languagesSection.module.css";

export function LanguagesSection({ userId, isEditable }: LanguagesSectionProps) {
  const t = useTranslations("Languages");

  const {
    languages,
    modalMode,
    languageName,
    selectedProficiency,
    availableLanguages,
    isRemoving,
    selectedForRemoval,
    canConfirm,
    handleAdd,
    handleEdit,
    handleClose,
    handleConfirm,
    handleStartRemoving,
    handleCancelRemoving,
    handleToggleRemoval,
    handleDelete,
    setLanguageName,
    setSelectedProficiency,
  } = useLanguagesSection(userId, isEditable);

  return (
    <Box className={styles.languagesPage}>
      <Box className={styles.content}>
        <Typography component="h1" className="pageTitle">
          {t("title")}
        </Typography>

        <Box className={styles.languageContent}>
          <Box className={styles.languageList}>
            {languages.map((language) => {
              const isSelected = selectedForRemoval.includes(language.id);
              const translationKey = getLanguageTranslationKey(language.name);

              return (
                <Box
                  key={language.id}
                  className={`${styles.language} ${isSelected ? styles.selectedLanguage : ""}`}
                  onClick={() =>
                    isRemoving ? handleToggleRemoval(language.id) : handleEdit(language)
                  }
                >
                  <Typography
                    className={`${styles.proficiency} ${
                      styles[getProficiencyClass(language.proficiency)]
                    }`}
                  >
                    {language.proficiency}
                  </Typography>

                  <Typography className={styles.languageName}>
                    {translationKey ? t(translationKey) : language.name}
                  </Typography>
                </Box>
              );
            })}
          </Box>

          {isEditable && (
            <Box className={styles.actions}>
              <Button
                variant="outlined"
                onClick={isRemoving ? handleCancelRemoving : handleAdd}
                className={styles.actionButton}
              >
                {isRemoving ? t("cancel") : t("add")}
              </Button>

              <Button
                variant="contained"
                onClick={isRemoving ? handleDelete : handleStartRemoving}
                disabled={isRemoving && selectedForRemoval.length === 0}
                className={styles.deleteButton}
              >
                {isRemoving ? (
                  <>
                    {t("removeSelected")}
                    <span className={styles.deleteCount}>{selectedForRemoval.length}</span>
                  </>
                ) : (
                  t("remove")
                )}
              </Button>
            </Box>
          )}
        </Box>
      </Box>

      <Dialog
        open={modalMode !== null}
        onClose={handleClose}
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
              <InputLabel id="language-label">{t("language")}</InputLabel>

              <Select
                labelId="language-label"
                value={languageName}
                label={t("language")}
                disabled={modalMode === "update"}
                onChange={(event) => setLanguageName(event.target.value)}
              >
                {modalMode === "add" ? (
                  availableLanguages.map((name) => {
                    const translationKey = getLanguageTranslationKey(name);

                    return (
                      <MenuItem key={name} value={name}>
                        {translationKey ? t(translationKey) : name}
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
                value={selectedProficiency}
                label={t("proficiency")}
                onChange={(event) =>
                  setSelectedProficiency(event.target.value as typeof selectedProficiency)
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
          <Button variant="outlined" onClick={handleClose} className={styles.cancelButton}>
            {t("cancel")}
          </Button>

          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={!canConfirm}
            className={styles.confirmButton}
          >
            {t("confirm")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
