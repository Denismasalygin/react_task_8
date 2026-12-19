import type { Cv as BackendCv } from "../../cvs-section/api/cvs.api.type";
import type { CvProject, CvProjectDisplay } from "../../cv-projects/model/cv-projects.type";

export function mapCvProjects(projects: BackendCv["projects"]): CvProject[] {
  return projects.map((project) => ({
    id: project.id,
    projectId: project.project_id,
    startDate: project.start_date,
    endDate: project.end_date,
    responsibilities: project.responsibilities
      ? project.responsibilities.split("\n").filter(Boolean)
      : [],
  }));
}

export function mapCvProjectsForDisplay(projects: BackendCv["projects"]): CvProjectDisplay[] {
  return projects.map((project) => ({
    id: project.id,
    projectId: project.project_id,
    startDate: project.start_date,
    endDate: project.end_date,
    responsibilities: project.responsibilities
      ? project.responsibilities.split("\n").filter(Boolean)
      : [],
    project: {
      id: project.project_id,
      name: project.name,
      internal_name: project.internal_name,
      domain: project.domain,
      description: project.description,
      ...project.project,
    },
  }));
}
