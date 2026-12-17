import { apiFetch } from "@/shared/lib/api";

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

interface LanguagesResponse {
  languages: LanguageCatalogItem[];
}

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Language request failed");
  }

  return result as T;
}

export async function getLanguageCatalog(): Promise<LanguageCatalogItem[]> {
  const response = await apiFetch("/languages");
  const result = await handleResponse<LanguagesResponse>(response);

  return result.languages;
}

export async function createLanguage(data: CreateLanguageData): Promise<LanguageCatalogItem> {
  const response = await apiFetch("/languages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<{ language: LanguageCatalogItem }>(response);

  return result.language;
}

export async function updateLanguage(
  id: string,
  data: UpdateLanguageData,
): Promise<LanguageCatalogItem> {
  const response = await apiFetch(`/languages/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<{ language: LanguageCatalogItem }>(response);

  return result.language;
}

export async function deleteLanguage(id: string): Promise<void> {
  const response = await apiFetch(`/languages/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to delete language");
  }
}
