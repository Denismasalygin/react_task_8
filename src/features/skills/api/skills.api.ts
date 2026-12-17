import { apiFetch } from "@/shared/lib/api";
import { getUserById } from "@/features/employees/api/getUserById";

import type { SkillCatalogItem, ProfileSkill } from "../model/skills.types";

interface BackendSkill {
  id: string;
  name: string;
  category_id: string;
  category: {
    id: string;
    name: string;
    parent_id: string | null;
  };
}

export interface BackendCategory {
  id: string;
  name: string;
  order: number;
  parent_id: string | null;
  children: BackendCategory[];
  _count: {
    skills: number;
  };
}

interface SkillsResponse {
  skills: BackendSkill[];
}

interface CategoriesResponse {
  categories: BackendCategory[];
}

interface SkillResponse {
  skill: BackendSkill;
}

interface CategoryResponse {
  category: BackendCategory;
}

export interface CreateSkillCategoryData {
  name: string;
  order?: number;
  parent_id?: string | null;
}

export interface CreateSkillData {
  name: string;
  category_id: string;
}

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

export async function getProfileSkills(userId: string): Promise<ProfileSkill[]> {
  const employee = await getUserById(userId);

  return (employee.profile?.skills ?? []).map((skill) => ({
    id: skill.id,
    name: skill.name,
    mastery: skill.mastery as ProfileSkill["mastery"],
  }));
}

export async function addProfileSkill(
  userId: string,
  data: {
    name: string;
    categoryId: string;
    mastery: string;
  },
): Promise<void> {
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
  data: { mastery: string },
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
