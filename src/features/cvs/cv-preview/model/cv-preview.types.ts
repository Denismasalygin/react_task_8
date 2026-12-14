import type { Cv } from "@/features/cvs/cvs-section/model/cvs.types";
import type { SkillGroup } from "@/features/skills/model/skills.types";
import type { ProfileLanguage } from "@/features/languages/model/languages.types";
import type { CvProjectDisplay } from "@/features/cvs/cv-projects/model/cv-projects.types";

export interface CvProfessionalSkill {
  id: string;
  category: string;
  skills: string[];
  experienceYears: number;
  lastUsed: number;
}

export interface CvPreviewProps {
  cv: Cv;
  employeeName: string;
  skills: SkillGroup[];
  languages: ProfileLanguage[];
  projects: CvProjectDisplay[];
}
