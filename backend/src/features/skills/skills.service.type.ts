export interface UpdateSkillData {
  name?: string;
  category_id?: string;
}

export interface UpdateSkillCategoryData {
  name?: string;
  order?: number;
  parent_id?: string | null;
}

export interface CreateSkillCategoryData {
  name: string;
  order?: number;
  parent_id?: string | null;
}
