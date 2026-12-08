"use client";

import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

import { PROFICIENCY_OPTIONS } from "../model/languages.constants";
import { useLanguagesSection } from "../model/useLanguagesSection";
import { Proficiency, type LanguagesSectionProps } from "../model/languages.types";

import styles from "./languagesSection.module.css";

export function LanguagesSection({ isEditable }: LanguagesSectionProps) {
  const theme = useTheme();

  const {
    languages,
    modalOpen,
    modalMode,
    languageName,
    proficiency,
    deleteMode,
    selectedForDeletion,
    availableLanguages,
    canConfirm,
    setLanguageName,
    setProficiency,
    openAddModal,
    openUpdateModal,
    handleClose,
    handleConfirm,
    toggleDeleteMode,
    toggleLanguageSelection,
    handleDelete,
  } = useLanguagesSection(isEditable);

  const getProficiencyClass = (level: Proficiency) => {
    switch (level) {
      case Proficiency.A1:
      case Proficiency.A2:
        return styles.levelBeginner;
      case Proficiency.B1:
      case Proficiency.B2:
        return styles.levelIntermediate;
      case Proficiency.C1:
        return styles.levelAdvanced;
      case Proficiency.C2:
      case Proficiency.Native:
        return styles.levelNative;
    }
  };

  return (
    <Box
      className={styles.languagesPage}
      sx={{
        color: "text.primary",
        "--languages-text": theme.palette.text.primary,
        "--languages-muted": theme.palette.text.secondary,
        "--languages-track": theme.palette.action.disabledBackground,
      }}
    >
      <Box className={styles.content}>
        <Box className={styles.languageList}>
          {languages.map((language) => {
            const isSelected = selectedForDeletion.includes(language.id);

            return (
              <Box
                key={language.id}
                className={`${styles.language} ${isSelected ? styles.selectedLanguage : ""}`}
                onClick={() =>
                  deleteMode ? toggleLanguageSelection(language.id) : openUpdateModal(language)
                }
                sx={{
                  cursor: isEditable ? "pointer" : "default",
                }}
              >
                <Typography
                  className={`${styles.proficiency} ${getProficiencyClass(language.proficiency)}`}
                >
                  {language.proficiency}
                </Typography>

                <Typography className={styles.languageName}>{language.name}</Typography>
              </Box>
            );
          })}
        </Box>

        {isEditable && (
          <Box className={styles.actions}>
            <Button
              className={styles.actionButton}
              variant="outlined"
              onClick={deleteMode ? toggleDeleteMode : openAddModal}
            >
              {deleteMode ? "Cancel" : "Add language"}
            </Button>

            <Button
              className={styles.deleteButton}
              variant="contained"
              disabled={deleteMode && selectedForDeletion.length === 0}
              onClick={deleteMode ? handleDelete : toggleDeleteMode}
            >
              {deleteMode ? (
                <>
                  Delete
                  <span className={styles.deleteCount}>{selectedForDeletion.length}</span>
                </>
              ) : (
                "Remove languages"
              )}
            </Button>
          </Box>
        )}
      </Box>

      <Dialog open={modalOpen} onClose={handleClose} fullWidth maxWidth="xs">
        <DialogTitle>{modalMode === "add" ? "Add language" : "Update language"}</DialogTitle>

        <DialogContent>
          <FormControl fullWidth margin="normal" disabled={modalMode === "update"}>
            <InputLabel>Language</InputLabel>

            <Select
              value={languageName}
              label="Language"
              onChange={(event) => setLanguageName(event.target.value)}
            >
              {modalMode === "update" ? (
                <MenuItem value={languageName}>{languageName}</MenuItem>
              ) : (
                availableLanguages.map((name) => (
                  <MenuItem key={name} value={name}>
                    {name}
                  </MenuItem>
                ))
              )}
            </Select>
          </FormControl>

          <FormControl fullWidth margin="normal">
            <InputLabel>Language proficiency</InputLabel>

            <Select
              value={proficiency}
              label="Language proficiency"
              onChange={(event) => setProficiency(event.target.value as Proficiency)}
            >
              {PROFICIENCY_OPTIONS.map((level) => (
                <MenuItem key={level} value={level}>
                  {level}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>

        <DialogActions className={styles.modalActions}>
          <Button
            variant="outlined"
            onClick={handleClose}
            sx={{
              minWidth: 120,
              height: 40,
              borderRadius: "20px",
              color: theme.palette.text.secondary,
              borderColor: theme.palette.text.secondary,
            }}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleConfirm}
            disabled={!canConfirm}
            sx={{
              minWidth: 120,
              height: 40,
              borderRadius: "20px",
              color: "#fff",
              backgroundColor: "#b03a3e",
              "&:hover": { backgroundColor: "#922f33" },
              "&.Mui-disabled": {
                color: "#fff",
                backgroundColor: "#b03a3e",
                opacity: 0.45,
              },
            }}
          >
            {modalMode === "add" ? "Confirm" : "Update"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
