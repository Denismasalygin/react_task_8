import type { LanguageCatalogItem } from "../api/languages.api.type";
export interface UseLanguageCreateOptions {
  languageName: string;
  nativeName: string;
  iso2: string;
  setLanguages: React.Dispatch<React.SetStateAction<LanguageCatalogItem[]>>;
  setError: (error: string | null) => void;
  onSuccess: () => void;
}
