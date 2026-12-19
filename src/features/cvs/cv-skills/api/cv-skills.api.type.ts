import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api.type";

export interface CvResponse {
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
