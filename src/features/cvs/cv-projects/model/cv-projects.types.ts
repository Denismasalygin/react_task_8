import type { Dispatch, SetStateAction } from "react";

export interface AvailableProject {
  id: string;
  name: string;
  domain: string;
  description: string;
  environment: string[];
}

export interface CvProject {
  id: string;
  projectId: string;
  startDate: string;
  endDate: string | null;
  responsibilities: string[];
}

export interface CvProjectDisplay extends CvProject {
  project: AvailableProject;
}

export interface CvProjectFormValues {
  projectId: string;
  startDate: string;
  endDate: string;
  responsibilities: string;
}

export type CvProjectDialogMode = "create" | "update";

export interface CvProjectDialogProps {
  open: boolean;
  mode: CvProjectDialogMode;
  availableProjects: AvailableProject[];
  project: CvProjectDisplay | null;
  onClose: () => void;
  onSubmit: (values: CvProjectFormValues) => void;
}

export type CvProjectSortDirection = "asc" | "desc";

export interface CvProjectsSectionProps {
  projects: CvProject[];
  setProjects: Dispatch<SetStateAction<CvProject[]>>;
}
