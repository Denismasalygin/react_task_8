export interface UpdateCvSkillData {
  skillId?: string;
  mastery?: string | null;
}

export interface AddCvSkillData {
  skillId: string;
  mastery?: string | null;
}
