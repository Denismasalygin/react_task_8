import type { Project } from "../api/projects.api.type";
export interface ProjectDeleteDialogProps {
  selectedProjects: Project[];
  isDeleteDialogOpen: boolean;
  handleCloseDeleteDialog: (busy: boolean) => void;
  handleDeleteSelected: () => Promise<void>;
  isDeleting: boolean;
}
