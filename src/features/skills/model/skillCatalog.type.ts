import type { BackendCategory } from "../api/skills.api.type";
import type { SkillCatalogItem } from "@/entities/skill/skills.type";
export type SortField = "name" | "type" | "category";
export type SortOrder = "asc" | "desc";
export type CatalogRow = SkillCatalogItem & { typeName: string; categoryName: string };
export interface SkillDialogProps {
  categories: BackendCategory[];
  skills: SkillCatalogItem[];
  onClose: () => void;
  onCreated: () => void;
}
export interface SkillDraft {
  skillName: string;
  selectedTypeId: string;
  selectedCategoryId: string;
  newTypeName: string;
  newCategoryName: string;
}

export interface SkillMenu {
  anchor: HTMLElement;
  skill: SkillCatalogItem;
}

export interface CreatedType {
  name: string;
  id: string;
}
export interface CreatedCategory extends CreatedType {
  parent: string;
}
