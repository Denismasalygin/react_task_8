import type { UseLanguageDeleteOptions } from "./useLanguageDelete.type";
import { useState } from "react";

import { deleteLanguage } from "../api/languages.api";

export function useLanguageDelete({
  setLanguages,
  setError,
  loadLanguages,
}: UseLanguageDeleteOptions) {
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggleLanguage = (languageId: string) => {
    setSelectedLanguages((previous) =>
      previous.includes(languageId)
        ? previous.filter((id) => id !== languageId)
        : [...previous, languageId],
    );
  };

  const handleDeleteSelected = async () => {
    if (selectedLanguages.length === 0 || isDeleting) return;

    setIsDeleting(true);
    setError(null);

    try {
      await Promise.all(selectedLanguages.map((languageId) => deleteLanguage(languageId)));

      setLanguages((previous) =>
        previous.filter((language) => !selectedLanguages.includes(language.id)),
      );

      setSelectedLanguages([]);
    } catch (error) {
      console.error("Failed to delete selected languages:", error);
      setError("deleteError");

      await loadLanguages();
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    state: { selectedLanguages, isDeleting },
    data: { hasSelectedLanguages: selectedLanguages.length > 0 },
    handlers: { handleToggleLanguage, handleDeleteSelected },
  };
}
