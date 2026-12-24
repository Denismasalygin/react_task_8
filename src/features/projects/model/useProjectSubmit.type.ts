import type { Project } from "../api/projects.api.type";

export interface UseProjectSubmitOptions {
  dialogMode: "create" | "update";
  selectedProject: Project | null;
  loadProjects: () => Promise<void>;
  closeAfterSubmit: () => void;
  setError: (value: string) => void;
}
