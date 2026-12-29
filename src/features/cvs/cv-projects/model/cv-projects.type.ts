import type { Cv } from "../../cvs-section/api/cvs.api.type";
import type { EnvironmentSkill } from "../../../../../shared/experience.type";

export interface AvailableProject {
  environment: EnvironmentSkill[];
  id: string;
  name: string;
  internal_name: string;
  domain: string;
  description: string;
  start_date: string;
  end_date: string | null;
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
  onSubmit: (values: CvProjectFormValues) => void | Promise<void>;
}

export type CvProjectSortField = "projectName" | "domain" | "startDate" | "endDate";

export type CvProjectSort = {
  field: CvProjectSortField;
  direction: "asc" | "desc";
};

export interface CvProjectsSectionProps {
  isEditable: boolean;
  cvId: string;
  projects: CvProject[];
  onUpdated: (cv: Cv) => void;
}
