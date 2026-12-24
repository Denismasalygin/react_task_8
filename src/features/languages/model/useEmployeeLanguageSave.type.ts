import type { ModalMode, Proficiency } from "./languages.type";
import type { LanguageCatalogItem } from "../api/languages.api.type";

export interface UseEmployeeLanguageSaveOptions {
  userId: string;
  isEditable: boolean;
  form: {
    modalMode: ModalMode;
    languageName: string;
    selectedProficiency: Proficiency | "";
    availableLanguages: LanguageCatalogItem[];
    editingLanguageId: string | null;
  };
  loadLanguages: () => Promise<void>;
  onSuccess: () => void;
}
