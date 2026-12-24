import type { useLanguageForm } from "../model/useLanguageForm";
import type { useLanguageCreate } from "../model/useLanguageCreate";
export interface LanguageCreateDialogProps {
  form: ReturnType<typeof useLanguageForm>;
  create: ReturnType<typeof useLanguageCreate>;
}
