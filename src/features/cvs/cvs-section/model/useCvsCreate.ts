import type { UseCvsCreateOptions } from "./useCvsCreate.type";
import { useCallback, useState } from "react";

import { createCv } from "../api/cvs.api";

import type { CvFormValues } from "./cvs.type";

export function useCvsCreate({ mapCv, setCvs, setError }: UseCvsCreateOptions) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleOpenCreateModal = useCallback(() => {
    setIsCreateModalOpen(true);
  }, []);

  const handleCloseCreateModal = useCallback(() => {
    setIsCreateModalOpen(false);
  }, []);

  const handleCreateCv = useCallback(
    async (values: CvFormValues) => {
      if (!values.name.trim()) return;

      try {
        setError(null);

        const createdCv = await createCv({
          name: values.name.trim(),
          education: values.education.trim(),
          description: values.description.trim(),
        });

        setCvs((previous) => [...previous, mapCv(createdCv)]);
        setIsCreateModalOpen(false);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Failed to create CV");
        throw error;
      }
    },
    [mapCv, setCvs, setError],
  );

  return {
    isCreateModalOpen,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleCreateCv,
  };
}
