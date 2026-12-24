import type { User } from "@/entities/user/model/user.type";

export interface EmployeeSkill {
  id: string;
  mastery: string;
  skill_id: string;
  profile_id: string;
}

export interface EmployeeLanguage {
  id: string;
  language_id: string;
  proficiency: string;
  profile_id: string;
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

export interface GetUserByIdResponse {
  user: EmployeeProfile;
}
