import type { UseLanguageCreateOptions } from "./useLanguageCreate.type";
import { useState } from "react";

import { createLanguage } from "../api/languages.api";
import type { CreateLanguageData } from "../api/languages.api.type";

export function useLanguageCreate({
  languageName,
  nativeName,
  iso2,
  setLanguages,
  setError,
  onSuccess,
}: UseLanguageCreateOptions) {
  const [isSaving, setIsSaving] = useState(false);

  const handleAddLanguage = async () => {
    const isValid = Boolean(
      languageName.trim() && nativeName.trim() && /^[a-z]{2}$/i.test(iso2.trim()),
    );

    if (!isValid || isSaving) return;

    const data: CreateLanguageData = {
      name: languageName.trim(),
      native_name: nativeName.trim(),
      iso2: iso2.trim().toLowerCase(),
    };

    setIsSaving(true);
    setError(null);

    try {
      const language = await createLanguage(data);

      setLanguages((previous) =>
        [...previous, language].sort((a, b) => a.name.localeCompare(b.name)),
      );

      onSuccess();
    } catch (error) {
      console.error("Failed to create language:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  return {
    isSaving,
    handleAddLanguage,
  };
}
