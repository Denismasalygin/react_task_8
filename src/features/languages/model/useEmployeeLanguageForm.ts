import { useCallback, useMemo, useState } from "react";

import type { LanguageCatalogItem } from "../api/languages.api.type";
import type { ModalMode, ProfileLanguage, Proficiency } from "./languages.type";

export function useEmployeeLanguageForm(
  languages: ProfileLanguage[],
  languageCatalog: LanguageCatalogItem[],
) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [languageName, setLanguageName] = useState("");
  const [selectedProficiency, setSelectedProficiency] = useState<Proficiency | "">("");
  const [editingLanguageId, setEditingLanguageId] = useState<string | null>(null);

  const availableLanguages = useMemo(
    () =>
      languageCatalog.filter((item) => !languages.some((language) => language.name === item.name)),
    [languageCatalog, languages],
  );

  const editingLanguage = languages.find((language) => language.id === editingLanguageId);

  const handleOpenAdd = useCallback(() => {
    setLanguageName("");
    setSelectedProficiency("");
    setEditingLanguageId(null);
    setModalMode("add");
  }, []);

  const handleOpenEdit = useCallback((language: ProfileLanguage) => {
    setEditingLanguageId(language.id);
    setLanguageName(language.name);
    setSelectedProficiency(language.proficiency);
    setModalMode("update");
  }, []);

  const handleClose = useCallback(() => {
    setModalMode(null);
    setEditingLanguageId(null);
  }, []);

  return {
    state: {
      modalMode,
      languageName,
      selectedProficiency,
      editingLanguageId,
    },
    data: { editingLanguage, availableLanguages },
    handlers: {
      setLanguageName,
      setSelectedProficiency,
      handleOpenAdd,
      handleOpenEdit,
      handleClose,
    },
  };
}
