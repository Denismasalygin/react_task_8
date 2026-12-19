import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api.type";
import type { AvailableProject } from "../model/cv-projects.type";

export interface AddCvProjectData {
  projectId: string;
}

export interface UpdateCvProjectData {
  name?: string;
  internal_name?: string;
  description?: string;
  responsibilities?: string;
  domain?: string;
  start_date?: string;
  end_date?: string | null;
}

export interface CvResponse {
  cv: Cv;
}

export interface ProjectsResponse {
  projects: AvailableProject[];
}
