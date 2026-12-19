import type { ModalMode, Proficiency } from "./languages.type";
export interface UseEmployeeLanguageSaveOptions {
  userId: string;
  isEditable: boolean;
  form: {
    modalMode: ModalMode;
    languageName: string;
    selectedProficiency: Proficiency | "";
    availableLanguages: string[];
    editingLanguageId: string | null;
  };
  loadLanguages: () => Promise<void>;
  onSuccess: () => void;
}
