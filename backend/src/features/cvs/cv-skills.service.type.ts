export interface UpdateCvSkillData {
  name?: string;
  categoryId?: string;
  mastery?: string | null;
}

export interface AddCvSkillData {
  name: string;
  categoryId: string;
  mastery?: string;
}
