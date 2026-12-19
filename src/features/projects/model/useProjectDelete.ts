import { useState } from "react";

import { deleteProject } from "../api/projects.api";

import type { UseProjectDeleteOptions } from "./useProjectDelete.type";

export function useProjectDelete({
  selectedProjectIds,
  clearSelection,
  closeAfterDelete,
  loadProjects,
  setError,
}: UseProjectDeleteOptions) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteSelected = async () => {
    if (selectedProjectIds.length === 0 || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      await Promise.all(selectedProjectIds.map((projectId) => deleteProject(projectId)));

      clearSelection();
      closeAfterDelete();

      await loadProjects();
    } catch (error) {
      console.error("Failed to delete selected projects:", error);
      setError("deleteError");
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    isDeleting,
    handleDeleteSelected,
  };
}
