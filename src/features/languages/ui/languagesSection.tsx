"use client";

import { useState } from "react";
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
import styles from "./languagesSection.module.css";

type Proficiency = "A1" | "A2" | "B1" | "B2" | "C1" | "C2" | "Native";

interface ProfileLanguage {
  id: string;
  name: string;
  proficiency: Proficiency;
}

const proficiencyOptions: Proficiency[] = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

const languageCatalog = [
  "English",
  "German",
  "Russian",
  "Spanish",
  "French",
  "Italian",
  "Chinese",
  "Japanese",
];

const initialLanguages: ProfileLanguage[] = [
  { id: "1", name: "Russian", proficiency: "Native" },
  { id: "2", name: "English", proficiency: "B2" },
  { id: "3", name: "German", proficiency: "A1" },
];

interface LanguagesSectionProps {
  isEditable: boolean;
}

export function LanguagesSection({ isEditable }: LanguagesSectionProps) {
  const theme = useTheme();

  const [languages, setLanguages] = useState<ProfileLanguage[]>(initialLanguages);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "update">("add");
  const [selectedLanguage, setSelectedLanguage] = useState<ProfileLanguage | null>(null);

  const [languageName, setLanguageName] = useState("");
  const [proficiency, setProficiency] = useState<Proficiency>("A1");

  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedForDeletion, setSelectedForDeletion] = useState<string[]>([]);

  const availableLanguages = languageCatalog.filter(
    (name) => !languages.some((language) => language.name === name),
  );

  const canConfirm =
    modalMode === "add"
      ? Boolean(languageName)
      : selectedLanguage !== null && selectedLanguage.proficiency !== proficiency;

  const openAddModal = () => {
    setModalMode("add");
    setLanguageName("");
    setProficiency("A1");
    setSelectedLanguage(null);
    setModalOpen(true);
  };

  const openUpdateModal = (language: ProfileLanguage) => {
    if (!isEditable || deleteMode) return;

    setModalMode("update");
    setSelectedLanguage(language);
    setLanguageName(language.name);
    setProficiency(language.proficiency);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
    setSelectedLanguage(null);
  };

  const handleConfirm = () => {
    if (modalMode === "add") {
      if (!languageName) return;

      setLanguages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          name: languageName,
          proficiency,
        },
      ]);
    } else if (selectedLanguage) {
      setLanguages((prev) =>
        prev.map((language) =>
          language.id === selectedLanguage.id ? { ...language, proficiency } : language,
        ),
      );
    }

    handleClose();
  };

  const toggleDeleteMode = () => {
    setDeleteMode((prev) => !prev);
    setSelectedForDeletion([]);
  };

  const toggleLanguageSelection = (id: string) => {
    if (!deleteMode) return;

    setSelectedForDeletion((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleDelete = () => {
    setLanguages((prev) => prev.filter((language) => !selectedForDeletion.includes(language.id)));

    setSelectedForDeletion([]);
    setDeleteMode(false);
  };

  const getProficiencyClass = (level: Proficiency) => {
    switch (level) {
      case "A1":
      case "A2":
        return styles.levelBeginner;
      case "B1":
      case "B2":
        return styles.levelIntermediate;
      case "C1":
        return styles.levelAdvanced;
      case "C2":
      case "Native":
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
              {proficiencyOptions.map((level) => (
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
