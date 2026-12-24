import type { Cv } from "@/features/cvs/cvs-section/model/cvs.type";
import type { SkillGroup } from "@/entities/skill/skills.type";
import type { CvLanguage } from "../../cvs-section/api/cvs.api.type";
import type { CvProjectDisplay } from "@/features/cvs/cv-projects/model/cv-projects.type";

export interface CvPreviewProps {
  cv: Cv;
  employeeName: string;
  employeePosition?: string;
  skills: SkillGroup[];
  languages: CvLanguage[];
  projects: CvProjectDisplay[];
}
