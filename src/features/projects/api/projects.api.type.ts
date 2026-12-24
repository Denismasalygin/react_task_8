import type { EnvironmentSkill } from "../../../../shared/experience.type";
export interface Project {
  id: string;
  name: string;
  internal_name: string;
  environment: EnvironmentSkill[];
  domain: string;
  start_date: string;
  end_date: string | null;
  description: string;
}
export interface CreateProjectData {
  name: string;
  skillIds: string[];
  domain: string;
  start_date: string;
  end_date?: string | null;
  description: string;
}
export interface UpdateProjectData {
  name?: string;
  skillIds?: string[];
  domain?: string;
  start_date?: string;
  end_date?: string | null;
  description?: string;
}
export interface ProjectsResponse {
  projects: Project[];
}
export interface ProjectResponse {
  project: Project;
}
export interface MessageResponse {
  message: string;
}
