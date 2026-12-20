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
  isEditable: boolean;
  cvId: string;
  groups: SkillGroup[];
  setGroups: Dispatch<SetStateAction<SkillGroup[]>>;
}
export interface SkillsFormHandlers {
  setSelectedSkillId: Dispatch<SetStateAction<string>>;
  setSelectedMastery: Dispatch<SetStateAction<SkillMastery | "">>;
  handleAdd: () => void;
  handleEdit: (skill: ProfileSkill) => void;
  handleClose: () => void;
  resetAfterSave: () => void;
}

export interface SkillsFormResult {
  modalMode: ModalMode;
  selectedSkillId: string;
  selectedMastery: SkillMastery | "";
  editingSkill: ProfileSkill | undefined;
  canConfirm: boolean;
  handlers: SkillsFormHandlers;
}

export interface SkillsFormOptions {
  isEditable?: boolean;
  groups: SkillGroup[];
  isRemoving: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  setError: (error: string | null) => void;
}

export interface SkillsRemovalResult {
  isRemoving: boolean;
  selectedForRemoval: string[];
  handleStartRemoving: () => void;
  handleCancelRemoving: () => void;
  handleToggleRemoval: (skillId: string) => void;
  handleDelete: () => Promise<void>;
}

export interface SkillEditorProps {
  groups: SkillGroup[];
  catalog: SkillCatalogItem[];
  form: SkillsFormResult;
  removal: SkillsRemovalResult;
  onConfirm: () => Promise<void>;
  isSubmitting: boolean;
  isEditable?: boolean;
  error?: string | null;
  showTitle?: boolean;
}
