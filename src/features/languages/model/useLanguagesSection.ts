import { useState } from "react";

import { INITIAL_LANGUAGES_MOCK, LANGUAGE_CATALOG_MOCK } from "./languages.mock";
import { Proficiency, type ProfileLanguage } from "./languages.types";

type ModalMode = "add" | "update";

export function useLanguagesSection(isEditable: boolean) {
  const [languages, setLanguages] = useState<ProfileLanguage[]>(INITIAL_LANGUAGES_MOCK);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>("add");
  const [selectedLanguage, setSelectedLanguage] = useState<ProfileLanguage | null>(null);

  const [languageName, setLanguageName] = useState("");
  const [proficiency, setProficiency] = useState<Proficiency>(Proficiency.A1);

  const [deleteMode, setDeleteMode] = useState(false);
  const [selectedForDeletion, setSelectedForDeletion] = useState<string[]>([]);

  const availableLanguages = LANGUAGE_CATALOG_MOCK.filter(
    (name) => !languages.some((language) => language.name === name),
  );

  const canConfirm =
    modalMode === "add"
      ? Boolean(languageName)
      : selectedLanguage !== null && selectedLanguage.proficiency !== proficiency;

  const openAddModal = () => {
    if (!isEditable) return;

    setModalMode("add");
    setLanguageName("");
    setProficiency(Proficiency.A1);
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
    if (!isEditable) return;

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
    if (!isEditable) return;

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
    if (!isEditable || selectedForDeletion.length === 0) return;

    setLanguages((prev) => prev.filter((language) => !selectedForDeletion.includes(language.id)));

    setSelectedForDeletion([]);
    setDeleteMode(false);
  };

  return {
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
  };
}
