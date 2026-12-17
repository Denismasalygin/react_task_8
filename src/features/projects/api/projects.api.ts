import { apiFetch } from "@/shared/lib/api";

export interface Project {
  id: string;
  name: string;
  internal_name: string;
  domain: string;
  start_date: string;
  end_date: string | null;
  description: string;
}

export interface CreateProjectData {
  name: string;
  internal_name: string;
  domain: string;
  start_date: string;
  end_date?: string | null;
  description: string;
}

export interface UpdateProjectData {
  name?: string;
  internal_name?: string;
  domain?: string;
  start_date?: string;
  end_date?: string | null;
  description?: string;
}

interface ProjectsResponse {
  projects: Project[];
}

interface ProjectResponse {
  project: Project;
}

interface MessageResponse {
  message: string;
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await apiFetch(url, options);

  let result: unknown;

  try {
    result = await response.json();
  } catch {
    throw new Error("Invalid server response");
  }

  if (!response.ok) {
    const message =
      typeof result === "object" &&
      result !== null &&
      "message" in result &&
      typeof result.message === "string"
        ? result.message
        : "Project request failed";

    throw new Error(message);
  }

  return result as T;
}

export async function getProjects(search?: string): Promise<Project[]> {
  const query = search?.trim() ? `?search=${encodeURIComponent(search.trim())}` : "";

  const result = await request<ProjectsResponse>(`/projects${query}`);

  return result.projects;
}

export async function createProject(data: CreateProjectData): Promise<Project> {
  const result = await request<ProjectResponse>("/projects", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return result.project;
}

export async function updateProject(projectId: string, data: UpdateProjectData): Promise<Project> {
  const result = await request<ProjectResponse>(`/projects/${projectId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return result.project;
}

export async function deleteProject(projectId: string): Promise<void> {
  await request<MessageResponse>(`/projects/${projectId}`, {
    method: "DELETE",
  });
}
