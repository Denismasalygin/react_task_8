import type { useEmployeeLanguageForm } from "../model/useEmployeeLanguageForm";
import type { useEmployeeLanguageSave } from "../model/useEmployeeLanguageSave";
export interface LanguageDialogProps {
  form: ReturnType<typeof useEmployeeLanguageForm>;
  save: ReturnType<typeof useEmployeeLanguageSave>;
}
