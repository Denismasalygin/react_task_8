import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.types";

export interface EmployeeSkill {
  id: string;
  mastery: string;
  skill_id: string;
  profile_id: string;
  skill: {
    id: string;
    name: string;
    category_id: string;
    category: {
      id: string;
      name: string;
      order: number;
      parent_id: string | null;
    };
  };
}

export interface EmployeeLanguage {
  id: string;
  proficiency: string;
  language_id: string;
  profile_id: string;
  language: {
    id: string;
    name: string;
    native_name: string;
    iso2: string;
  };
}

export interface EmployeeProfile extends User {
  created_at: string;
  profile: {
    first_name: string;
    last_name: string;
    full_name: string;
    avatar: string | null;
    skills: EmployeeSkill[];
    languages: EmployeeLanguage[];
  } | null;
}

interface GetUserByIdResponse {
  user: EmployeeProfile;
}

export async function getUserById(id: string): Promise<EmployeeProfile> {
  const response = await apiFetch(`/users/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch employee");
  }

  const data: GetUserByIdResponse = await response.json();

  return data.user;
}
