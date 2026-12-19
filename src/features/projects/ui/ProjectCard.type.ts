import type { Project } from "../api/projects.api.type";
export interface ProjectCardProps {
  project: Project;
  isSelected: boolean;
  isDeleting: boolean;
  isSaving: boolean;
  handleToggleProject: (id: string) => void;
  handleOpenUpdateDialog: (project: Project) => void;
}
