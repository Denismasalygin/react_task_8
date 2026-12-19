import { useMemo, useState } from "react";

import type { Project } from "../api/projects.api.type";

export function useProjectSelection(projects: Project[]) {
  const [selectedProjectIds, setSelectedProjectIds] = useState<string[]>([]);

  const selectedProjects = useMemo(
    () => projects.filter((project) => selectedProjectIds.includes(project.id)),
    [projects, selectedProjectIds],
  );

  const hasSelectedProjects = selectedProjectIds.length > 0;

  const handleToggleProject = (projectId: string) => {
    setSelectedProjectIds((previous) =>
      previous.includes(projectId)
        ? previous.filter((id) => id !== projectId)
        : [...previous, projectId],
    );
  };

  const clearSelection = () => {
    setSelectedProjectIds([]);
  };

  return {
    selectedProjectIds,
    selectedProjects,
    hasSelectedProjects,
    handleToggleProject,
    clearSelection,
  };
}
