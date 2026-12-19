import { useState } from "react";
import type {
  CvProjectDialogMode,
  CvProjectDisplay,
  CvProjectFormValues,
} from "./cv-projects.type";
import type { useCvProjects } from "./useCvProjects";
export function useParticipationDialog({
  handleAddProject,
  handleUpdateProject,
}: ReturnType<typeof useCvProjects>["handlers"]) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState<CvProjectDialogMode>("create");
  const [selectedProject, setSelectedProject] = useState<CvProjectDisplay | null>(null);

  const handleOpenCreate = () => {
    setDialogMode("create");
    setSelectedProject(null);
    setIsDialogOpen(true);
  };

  const handleOpenUpdate = (project: CvProjectDisplay) => {
    setDialogMode("update");
    setSelectedProject(project);
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setSelectedProject(null);
    setDialogMode("create");
  };

  const handleSubmit = async (values: CvProjectFormValues) => {
    if (dialogMode === "update" && selectedProject) {
      await handleUpdateProject(selectedProject.id, values);
    } else {
      await handleAddProject(values);
    }
  };

  return {
    isDialogOpen,
    dialogMode,
    selectedProject,
    handleOpenCreate,
    handleOpenUpdate,
    handleCloseDialog,
    handleSubmit,
  };
}
