export type SkillMastery = "Novice" | "Advanced" | "Competent" | "Expert" | "Master";

export type ModalMode = "add" | "update" | null;

export interface ProfileSkill {
  id: string;
  name: string;
  mastery: SkillMastery;
}

export interface SkillGroup {
  id: string;
  title: string;
  skills: ProfileSkill[];
}

export interface SkillCatalogItem {
  id: string;
  name: string;
  categoryId: string;
}

export interface SkillsSectionProps {
  isEditable: boolean;
}
