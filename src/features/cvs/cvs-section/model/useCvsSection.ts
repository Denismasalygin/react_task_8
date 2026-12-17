import { useCallback, useEffect, useMemo, useState } from "react";

import { createCv, deleteCv, getCvs, type Cv as BackendCv } from "../api/cvs.api";
import type { Cv, CvFormValues, CvSortField, SortDirection } from "./cvs.types";

export function useCvsSection(employeeEmail: string) {
  const [cvs, setCvs] = useState<Cv[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<CvSortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCvId, setSelectedCvId] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const mapCv = useCallback(
    (cv: BackendCv): Cv => ({
      id: cv.id,
      name: cv.name,
      education: cv.education ?? "",
      description: cv.description ?? "",
      employeeEmail,
    }),
    [employeeEmail],
  );

  const loadCvs = useCallback(async () => {
    try {
      const result = await getCvs();
      setCvs(result.map(mapCv));
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to load CVs");
    } finally {
      setIsLoading(false);
    }
  }, [mapCv]);

  useEffect(() => {
    let isCancelled = false;

    getCvs()
      .then((result) => {
        if (isCancelled) return;

        setCvs(result.map(mapCv));
        setError(null);
      })
      .catch((error) => {
        if (isCancelled) return;

        setError(error instanceof Error ? error.message : "Failed to load CVs");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [mapCv]);

  const filteredCvs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return cvs
      .filter(
        (cv) =>
          cv.name.toLowerCase().includes(query) ||
          cv.education.toLowerCase().includes(query) ||
          cv.description.toLowerCase().includes(query),
      )
      .sort((first, second) => {
        const comparison = first[sortField].localeCompare(second[sortField]);

        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [cvs, searchQuery, sortField, sortDirection]);

  const handleSort = (field: CvSortField) => {
    if (sortField === field) {
      setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortDirection("asc");
  };

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleCreateCv = async (values: CvFormValues) => {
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
  };

  const handleOpenDeleteModal = (cvId: string) => {
    setSelectedCvId(cvId);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setSelectedCvId(null);
    setIsDeleteModalOpen(false);
  };

  const handleDeleteCv = async () => {
    if (!selectedCvId) return;

    try {
      setError(null);
      await deleteCv(selectedCvId);
      setCvs((previous) => previous.filter((cv) => cv.id !== selectedCvId));
      handleCloseDeleteModal();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete CV");
      throw error;
    }
  };

  return {
    cvs: filteredCvs,
    searchQuery,
    sortField,
    sortDirection,
    isCreateModalOpen,
    isDeleteModalOpen,
    selectedCvId,
    isLoading,
    error,
    setSearchQuery,
    handleSort,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleCreateCv,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteCv,
    loadCvs,
  };
}
