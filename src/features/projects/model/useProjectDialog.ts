import { useState } from "react";

import type { Project } from "../api/projects.api.type";

export function useProjectDialog() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isProjectDialogOpen, setIsProjectDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<"create" | "update">("create");

  const handleOpenCreateDialog = () => {
    setSelectedProject(null);
    setDialogMode("create");
    setIsProjectDialogOpen(true);
  };

  const handleOpenUpdateDialog = (project: Project) => {
    setSelectedProject(project);
    setDialogMode("update");
    setIsProjectDialogOpen(true);
  };

  const handleCloseProjectDialog = (isSaving: boolean) => {
    if (isSaving) return;

    setIsProjectDialogOpen(false);
    setSelectedProject(null);
  };

  const closeAfterSubmit = () => {
    setIsProjectDialogOpen(false);
    setSelectedProject(null);
  };

  return {
    selectedProject,
    isProjectDialogOpen,
    dialogMode,
    handleOpenCreateDialog,
    handleOpenUpdateDialog,
    handleCloseProjectDialog,
    closeAfterSubmit,
  };
}
