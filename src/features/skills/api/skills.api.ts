import { apiFetch } from "@/shared/lib/api";
import { getUserById } from "@/features/employees/api/getUserById";

import type { SkillCatalogItem, ProfileSkill } from "@/entities/skill/skills.type";
import type {
  BackendSkill,
  BackendCategory,
  SkillsResponse,
  CategoriesResponse,
  SkillResponse,
  CategoryResponse,
  CreateSkillCategoryData,
  CreateSkillData,
  AddProfileSkillData,
  UpdateProfileSkillData,
} from "./skills.api.type";

async function request<T>(url: string): Promise<T> {
  const response = await apiFetch(url);
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch skills");
  }

  return result as T;
}

async function sendRequest<T>(
  url: string,
  method: "POST" | "DELETE",
  data?: object,
): Promise<T | void> {
  const response = await apiFetch(url, {
    method,
    ...(data && {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Skill request failed");
  }

  if (response.status === 204) {
    return;
  }

  return (await response.json()) as T;
}

export async function getSkillCatalog(): Promise<SkillCatalogItem[]> {
  const { skills } = await request<SkillsResponse>("/skills");

  return skills.map((skill) => ({
    id: skill.id,
    name: skill.name,
    categoryId: skill.category_id,
  }));
}

export async function getSkillCategories(): Promise<BackendCategory[]> {
  const { categories } = await request<CategoriesResponse>("/skills/categories");
  return categories;
}

export async function createSkillCategory(data: CreateSkillCategoryData): Promise<BackendCategory> {
  const result = await sendRequest<CategoryResponse>("/skills/categories", "POST", data);

  return (result as CategoryResponse).category;
}

export async function deleteSkillCategory(id: string): Promise<void> {
  await sendRequest<void>(`/skills/categories/${id}`, "DELETE");
}

export async function createSkill(data: CreateSkillData): Promise<BackendSkill> {
  const result = await sendRequest<SkillResponse>("/skills", "POST", data);

  return (result as SkillResponse).skill;
}

export async function deleteSkill(id: string): Promise<void> {
  await sendRequest<void>(`/skills/${id}`, "DELETE");
}

export async function getProfileSkills(userId: string) {
  const employee = await getUserById(userId);

  return (employee.profile?.skills ?? []).map((skill) => ({
    id: skill.id,
    name: skill.name,
    categoryId: skill.categoryId,
    mastery: skill.mastery as ProfileSkill["mastery"],
  }));
}

export async function addProfileSkill(userId: string, data: AddProfileSkillData): Promise<void> {
  const response = await apiFetch("/profile/skills", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, userId }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to add skill");
  }
}

export async function updateProfileSkill(
  userId: string,
  skillId: string,
  data: UpdateProfileSkillData,
): Promise<void> {
  const response = await apiFetch(`/profile/skills/${skillId}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...data, userId }),
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to update skill");
  }
}

export async function deleteProfileSkill(userId: string, skillId: string): Promise<void> {
  const response = await apiFetch(
    `/profile/skills/${skillId}?userId=${encodeURIComponent(userId)}`,
    { method: "DELETE" },
  );

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to delete skill");
  }
}
