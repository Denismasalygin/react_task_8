import type { Project } from "../api/projects.api.type";

export type ProjectDialogMode = "create" | "update";

export type ProjectSortDirection = "asc" | "desc";

export interface ProjectFormValues {
  name: string;
  skillIds: string[];
  domain: string;
  start_date: string;
  end_date: string;
  description: string;
}

export interface ProjectDialogProps {
  open: boolean;
  mode: ProjectDialogMode;
  project: Project | null;
  onClose: () => void;
  onSubmit: (values: ProjectFormValues) => void | Promise<void>;
}
