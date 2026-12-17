import type { Dispatch, SetStateAction } from "react";

export enum SkillMastery {
  Novice = "Novice",
  Competent = "Competent",
  Advanced = "Advanced",
  Expert = "Expert",
  Master = "Master",
}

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
  userId: string;
  isEditable: boolean;
}

export interface CvSkillsSectionProps {
  cvId: string;
  groups: SkillGroup[];
  setGroups: Dispatch<SetStateAction<SkillGroup[]>>;
}
