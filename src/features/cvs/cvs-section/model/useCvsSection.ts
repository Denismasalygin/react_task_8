import { useMemo, useState } from "react";

import { DEFAULT_SORT_DIRECTION, DEFAULT_SORT_FIELD } from "./cvs.constants";
import { getInitialCvsMock } from "./cvs.mock";
import type { Cv, CvFormValues, CvSortField, SortDirection } from "./cvs.types";

export function useCvsSection(employeeEmail: string) {
  const [cvs, setCvs] = useState<Cv[]>(() => getInitialCvsMock(employeeEmail));

  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<CvSortField>(DEFAULT_SORT_FIELD);
  const [sortDirection, setSortDirection] = useState<SortDirection>(DEFAULT_SORT_DIRECTION);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCvId, setSelectedCvId] = useState<string | null>(null);

  const filteredCvs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return cvs
      .filter((cv) => {
        return (
          cv.name.toLowerCase().includes(query) ||
          cv.education.toLowerCase().includes(query) ||
          cv.description.toLowerCase().includes(query)
        );
      })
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

  const handleCreateCv = (values: CvFormValues) => {
    if (!values.name.trim()) return;

    const newCv: Cv = {
      id: crypto.randomUUID(),
      name: values.name.trim(),
      education: values.education.trim(),
      description: values.description.trim(),
      employeeEmail,
    };

    setCvs((previous) => [...previous, newCv]);
    setIsCreateModalOpen(false);
  };

  const handleOpenDeleteModal = (cvId: string) => {
    setSelectedCvId(cvId);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setSelectedCvId(null);
    setIsDeleteModalOpen(false);
  };

  const handleDeleteCv = () => {
    if (!selectedCvId) return;

    setCvs((previous) => previous.filter((cv) => cv.id !== selectedCvId));

    handleCloseDeleteModal();
  };

  return {
    cvs: filteredCvs,
    searchQuery,
    sortField,
    sortDirection,
    isCreateModalOpen,
    isDeleteModalOpen,
    selectedCvId,
    setSearchQuery,
    handleSort,
    handleOpenCreateModal,
    handleCloseCreateModal,
    handleCreateCv,
    handleOpenDeleteModal,
    handleCloseDeleteModal,
    handleDeleteCv,
  };
}
