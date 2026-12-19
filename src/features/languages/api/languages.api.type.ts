export interface LanguageCatalogItem {
  id: string;
  name: string;
  native_name: string;
  iso2: string;
}

export interface CreateLanguageData {
  name: string;
  native_name: string;
  iso2: string;
}

export type UpdateLanguageData = Partial<CreateLanguageData>;

export interface LanguagesResponse {
  languages: LanguageCatalogItem[];
}

export interface LanguageResponse {
  language: LanguageCatalogItem;
}
