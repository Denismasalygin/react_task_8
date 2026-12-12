import { useState } from "react";

import { INITIAL_LANGUAGES_MOCK, LANGUAGE_CATALOG_MOCK } from "./languages.mock";
import type { ModalMode, ProfileLanguage, Proficiency } from "./languages.types";

export function useLanguagesSection(isEditable: boolean) {
  const [languages, setLanguages] = useState<ProfileLanguage[]>(INITIAL_LANGUAGES_MOCK);

  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [languageName, setLanguageName] = useState("");
  const [selectedProficiency, setSelectedProficiency] = useState<Proficiency | "">("");
  const [editingLanguageId, setEditingLanguageId] = useState<string | null>(null);

  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const availableLanguages = LANGUAGE_CATALOG_MOCK.filter(
    (name) => !languages.some((language) => language.name === name),
  );

  const editingLanguage = languages.find((language) => language.id === editingLanguageId);

  const handleAdd = () => {
    if (!isEditable) return;

    setLanguageName("");
    setSelectedProficiency("");
    setEditingLanguageId(null);
    setModalMode("add");
  };

  const handleEdit = (language: ProfileLanguage) => {
    if (!isEditable || isRemoving) return;

    setEditingLanguageId(language.id);
    setLanguageName(language.name);
    setSelectedProficiency(language.proficiency);
    setModalMode("update");
  };

  const handleClose = () => {
    setModalMode(null);
    setEditingLanguageId(null);
  };

  const handleConfirm = () => {
    if (!isEditable || !selectedProficiency) return;

    const proficiency: Proficiency = selectedProficiency;

    if (modalMode === "add") {
      const languageExists = languages.some((language) => language.name === languageName);

      if (!languageName || languageExists) return;

      setLanguages((previousLanguages) => [
        ...previousLanguages,
        {
          id: crypto.randomUUID(),
          name: languageName,
          proficiency,
        },
      ]);
    }

    if (modalMode === "update" && editingLanguageId) {
      setLanguages((previousLanguages) =>
        previousLanguages.map((language) =>
          language.id === editingLanguageId ? { ...language, proficiency } : language,
        ),
      );
    }

    handleClose();
  };

  const handleStartRemoving = () => {
    if (!isEditable) return;

    setIsRemoving(true);
    setSelectedForRemoval([]);
  };

  const handleCancelRemoving = () => {
    setIsRemoving(false);
    setSelectedForRemoval([]);
  };

  const handleToggleRemoval = (languageId: string) => {
    if (!isRemoving) return;

    setSelectedForRemoval((previous) =>
      previous.includes(languageId)
        ? previous.filter((id) => id !== languageId)
        : [...previous, languageId],
    );
  };

  const handleDelete = () => {
    if (!isEditable || selectedForRemoval.length === 0) return;

    setLanguages((previousLanguages) =>
      previousLanguages.filter((language) => !selectedForRemoval.includes(language.id)),
    );

    setSelectedForRemoval([]);
    setIsRemoving(false);
  };

  const isUpdateChanged =
    modalMode === "update" &&
    editingLanguage !== undefined &&
    selectedProficiency !== editingLanguage.proficiency;

  const canConfirm =
    modalMode === "add"
      ? Boolean(languageName && selectedProficiency && availableLanguages.includes(languageName))
      : Boolean(isUpdateChanged);

  return {
    languages,
    modalMode,
    languageName,
    selectedProficiency,
    editingLanguage,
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
  };
}
