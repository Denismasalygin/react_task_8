import type { UseCvDetailsSaveOptions } from "./useCvDetailsSave.type";
import { useCallback, useState } from "react";

import { updateCv } from "../../cvs-section/api/cvs.api";

export function useCvDetailsSave({ cvId, cv, values, onSuccess }: UseCvDetailsSaveOptions) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpdate = useCallback(async () => {
    if (!cv || !values.name.trim() || isSaving) return;

    try {
      setIsSaving(true);
      setError(null);

      const updatedCv = await updateCv(cvId, {
        name: values.name.trim(),
        education: values.education.trim(),
        description: values.description.trim(),
      });

      onSuccess(updatedCv);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Failed to update CV");
    } finally {
      setIsSaving(false);
    }
  }, [cv, cvId, values, isSaving, onSuccess]);

  return {
    isSaving,
    error,
    handleUpdate,
  };
}
