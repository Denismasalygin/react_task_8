import type { LanguageCatalogItem } from "../api/languages.api.type";
export interface UseLanguageDeleteOptions {
  setLanguages: React.Dispatch<React.SetStateAction<LanguageCatalogItem[]>>;
  setError: (error: string | null) => void;
  loadLanguages: () => Promise<void>;
}
