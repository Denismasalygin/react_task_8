import type { UseEmployeeLanguageDeleteOptions } from "./useEmployeeLanguageDelete.type";
import { useState } from "react";

import { apiFetch } from "@/shared/lib/api";

export function useEmployeeLanguageDelete({
  userId,
  isEditable,
  selectedForRemoval,
  loadLanguages,
  onSuccess,
}: UseEmployeeLanguageDeleteOptions) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!isEditable || selectedForRemoval.length === 0 || isDeleting) return;

    try {
      setIsDeleting(true);

      await Promise.all(
        selectedForRemoval.map(async (languageId) => {
          const response = await apiFetch(
            `/profile/languages/${languageId}?userId=${encodeURIComponent(userId)}`,
            { method: "DELETE" },
          );

          if (!response.ok) {
            const result = await response.json();
            throw new Error(result.message || "Failed to delete language");
          }
        }),
      );

      await loadLanguages();
      onSuccess();
    } catch (error) {
      console.error("Failed to delete languages:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    isDeleting,
    handleDelete,
  };
}
