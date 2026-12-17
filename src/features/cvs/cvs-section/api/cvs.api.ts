import { apiFetch } from "@/shared/lib/api";

export interface Cv {
  id: string;
  name: string;
  education: string | null;
  description: string | null;
  created_at: string;
  user_id: string;
  skills: CvSkill[];
  languages: CvLanguage[];
  projects: CvProject[];
}

export interface CvSkill {
  id: string;
  name: string;
  categoryId: string;
  mastery: string | null;
  cv_id: string;
}

export interface CvLanguage {
  id: string;
  name: string;
  proficiency: string;
  cv_id: string;
}

export interface CvProject {
  id: string;
  name: string;
  internal_name: string;
  description: string;
  responsibilities: string;
  domain: string;
  start_date: string;
  end_date: string | null;
  cv_id: string;
  project_id: string;
}

export interface CreateCvData {
  name: string;
  education?: string;
  description?: string;
}

export type UpdateCvData = Partial<CreateCvData>;

export interface GetCvsParams {
  search?: string;
  sortBy?: "name" | "created_at";
  order?: "asc" | "desc";
}

interface CvsResponse {
  cvs: Cv[];
}

interface CvResponse {
  cv: Cv;
}

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "CV request failed");
  }

  return result as T;
}

export async function getCvs(params: GetCvsParams = {}): Promise<Cv[]> {
  const query = new URLSearchParams();

  if (params.search) query.set("search", params.search);
  if (params.sortBy) query.set("sortBy", params.sortBy);
  if (params.order) query.set("order", params.order);

  const queryString = query.toString();
  const endpoint = queryString ? `/cvs?${queryString}` : "/cvs";

  const response = await apiFetch(endpoint);
  const result = await handleResponse<CvsResponse>(response);

  return result.cvs;
}

export async function getCvById(id: string): Promise<Cv> {
  const response = await apiFetch(`/cvs/${id}`);
  const result = await handleResponse<CvResponse>(response);

  return result.cv;
}

export async function createCv(data: CreateCvData): Promise<Cv> {
  const response = await apiFetch("/cvs", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<CvResponse>(response);

  return result.cv;
}

export async function updateCv(id: string, data: UpdateCvData): Promise<Cv> {
  const response = await apiFetch(`/cvs/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<CvResponse>(response);

  return result.cv;
}

export async function deleteCv(id: string): Promise<void> {
  const response = await apiFetch(`/cvs/${id}`, {
    method: "DELETE",
  });

  await handleResponse<{ message: string }>(response);
}
