import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api.type";

export interface CvResponse {
  cv: Cv;
}

export interface AddCvSkillData {
  skillId: string;
  mastery: string;
}

export interface UpdateCvSkillData {
  skillId?: string;
  mastery?: string | null;
}
