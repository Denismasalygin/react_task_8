import type { UseEmployeeLanguageSaveOptions } from "./useEmployeeLanguageSave.type";
import { useState } from "react";

import { apiFetch } from "@/shared/lib/api";

export function useEmployeeLanguageSave({
  userId,
  isEditable,
  form,
  loadLanguages,
  onSuccess,
}: UseEmployeeLanguageSaveOptions) {
  const [isSaving, setIsSaving] = useState(false);

  const handleConfirm = async () => {
    if (!isEditable || !form.selectedProficiency || isSaving) return;

    try {
      setIsSaving(true);

      if (form.modalMode === "add") {
        const selectedLanguage = form.availableLanguages.find(
          (language) => language.name === form.languageName,
        );

        if (!selectedLanguage) return;

        const response = await apiFetch("/profile/languages", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            languageId: selectedLanguage.id,
            proficiency: form.selectedProficiency,
            userId,
          }),
        });

        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.message || "Failed to add language");
        }
      }

      if (form.modalMode === "update" && form.editingLanguageId) {
        const response = await apiFetch(`/profile/languages/${form.editingLanguageId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            proficiency: form.selectedProficiency,
            userId,
          }),
        });

        if (!response.ok) {
          const result = await response.json();
          throw new Error(result.message || "Failed to update language");
        }
      }

      await loadLanguages();
      onSuccess();
    } catch (error) {
      console.error("Failed to save language:", error);
    } finally {
      setIsSaving(false);
    }
  };

  return {
    isSaving,
    handleConfirm,
  };
}
