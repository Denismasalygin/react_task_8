import { apiFetch } from "@/shared/lib/api";
import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api";
import type { AvailableProject } from "../model/cv-projects.types";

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

interface CvResponse {
  cv: Cv;
}

interface ProjectsResponse {
  projects: AvailableProject[];
}

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "CV project request failed");
  }

  return result as T;
}

export async function getProjects(): Promise<AvailableProject[]> {
  const response = await apiFetch("/projects");
  const result = await handleResponse<ProjectsResponse>(response);

  return result.projects;
}

export async function addCvProject(cvId: string, data: AddCvProjectData): Promise<Cv> {
  const response = await apiFetch(`/cvs/${cvId}/projects`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<CvResponse>(response);

  return result.cv;
}

export async function updateCvProject(
  cvId: string,
  cvProjectId: string,
  data: UpdateCvProjectData,
): Promise<Cv> {
  const response = await apiFetch(`/cvs/${cvId}/projects/${cvProjectId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<CvResponse>(response);

  return result.cv;
}

export async function deleteCvProject(cvId: string, cvProjectId: string): Promise<Cv> {
  const response = await apiFetch(`/cvs/${cvId}/projects/${cvProjectId}`, {
    method: "DELETE",
  });

  const result = await handleResponse<CvResponse>(response);

  return result.cv;
}
