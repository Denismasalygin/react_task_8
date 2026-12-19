export interface BackendSkill {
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

export interface SkillsResponse {
  skills: BackendSkill[];
}

export interface CategoriesResponse {
  categories: BackendCategory[];
}

export interface SkillResponse {
  skill: BackendSkill;
}

export interface CategoryResponse {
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

export interface AddProfileSkillData {
  name: string;
  categoryId: string;
  mastery: string;
}

export interface UpdateProfileSkillData {
  mastery: string;
}
