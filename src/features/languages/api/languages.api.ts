import { apiFetch } from "@/shared/lib/api";

export interface LanguageCatalogItem {
  id: string;
  name: string;
  native_name: string;
  iso2: string;
}

interface LanguagesResponse {
  languages: LanguageCatalogItem[];
}

export async function getLanguageCatalog(): Promise<LanguageCatalogItem[]> {
  const response = await apiFetch("/languages");

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch languages");
  }

  return (result as LanguagesResponse).languages;
}
