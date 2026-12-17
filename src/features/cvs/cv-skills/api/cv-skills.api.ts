import { apiFetch } from "@/shared/lib/api";
import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api";

interface CvResponse {
  cv: Cv;
}

export interface AddCvSkillData {
  name: string;
  categoryId: string;
  mastery: string;
}

export interface UpdateCvSkillData {
  name?: string;
  categoryId?: string;
  mastery?: string | null;
}

async function handleResponse(response: Response): Promise<Cv> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "CV skill request failed");
  }

  return (result as CvResponse).cv;
}

export async function addCvSkill(cvId: string, data: AddCvSkillData): Promise<Cv> {
  const response = await apiFetch(`/cvs/${cvId}/skills`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

export async function updateCvSkill(
  cvId: string,
  skillId: string,
  data: UpdateCvSkillData,
): Promise<Cv> {
  const response = await apiFetch(`/cvs/${cvId}/skills/${skillId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return handleResponse(response);
}

export async function deleteCvSkill(cvId: string, skillId: string): Promise<Cv> {
  const response = await apiFetch(`/cvs/${cvId}/skills/${skillId}`, {
    method: "DELETE",
  });

  return handleResponse(response);
}
