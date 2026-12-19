import type { SkillsRemovalResult as CvSkillsRemovalResult } from "@/entities/skill/skills.type";
export type { CvSkillsRemovalResult };
import type { Dispatch, SetStateAction } from "react";

import type { BackendCategory } from "@/features/skills/api/skills.api.type";

import type {
  SkillCatalogItem,
  SkillGroup,
  SkillMastery,
  ModalMode,
} from "@/entities/skill/skills.type";

export interface CvSkillsData {
  skillCatalog: SkillCatalogItem[];
  categories: BackendCategory[];
  isLoading: boolean;
  error: string | null;
}

export interface CvSkillsSubmission {
  isSubmitting: boolean;
  setIsSubmitting: Dispatch<SetStateAction<boolean>>;
}

export interface CvSkillsSaveData {
  skillCatalog: SkillCatalogItem[];
  categories: BackendCategory[];
}

export interface CvSkillsSaveForm {
  modalMode: ModalMode;
  selectedSkillId: string;
  selectedMastery: SkillMastery | "";
  editingSkillId: string | null;
}

export interface CvSkillsSaveCallbacks {
  setError: (error: string | null) => void;
  onSuccess: () => void;
}

export interface CvSkillsSaveOptions {
  cvId: string;
  data: CvSkillsSaveData;
  form: CvSkillsSaveForm;
  submission: CvSkillsSubmission;
  setGroups: Dispatch<SetStateAction<SkillGroup[]>>;
  callbacks: CvSkillsSaveCallbacks;
}

export interface CvSkillsRemovalOptions {
  cvId: string;
  categories: BackendCategory[];
  setGroups: Dispatch<SetStateAction<SkillGroup[]>>;
  submission: CvSkillsSubmission;
  setError: (error: string | null) => void;
}

export interface CvSkillsDataOptions {
  cvId: string;
  setGroups: Dispatch<SetStateAction<SkillGroup[]>>;
}
