import type { UseCvsDeleteOptions } from "./useCvsDelete.type";
import { useCallback, useState } from "react";

import { deleteCv } from "../api/cvs.api";

export function useCvsDelete({ setCvs, setError }: UseCvsDeleteOptions) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleting, setDeleting] = useState(false);
  const [selectedCvId, setSelectedCvId] = useState<string | null>(null);

  const handleOpenDeleteModal = useCallback((cvId: string) => {
    setSelectedCvId(cvId);
    setIsDeleteModalOpen(true);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setSelectedCvId(null);
    setIsDeleteModalOpen(false);
  }, []);

  const handleDeleteCv = useCallback(async () => {
    if (!selectedCvId || isDeleting) return;
    setDeleting(true);

    try {
      setError(null);
      await deleteCv(selectedCvId);

      setCvs((previous) => previous.filter((cv) => cv.id !== selectedCvId));

      handleCloseDeleteModal();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete CV");
      throw error;
    } finally {
      setDeleting(false);
    }
  }, [selectedCvId, isDeleting, setCvs, setError, handleCloseDeleteModal]);

  return {
    isDeleteModalOpen,
    isDeleting,
    selectedCvId,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteCv,
  };
}
