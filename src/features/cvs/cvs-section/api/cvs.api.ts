import type {
  Cv,
  CreateCvData,
  UpdateCvData,
  GetCvsParams,
  CvsResponse,
  CvResponse,
  CvMessageResponse,
} from "./cvs.api.type";

import { apiFetch } from "@/shared/lib/api";

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "CV request failed");
  }

  return result as T;
}

export async function getCvs(params: GetCvsParams = {}): Promise<Cv[]> {
  const query = new URLSearchParams();

  if (params.userId) query.set("userId", params.userId);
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

  await handleResponse<CvMessageResponse>(response);
}
