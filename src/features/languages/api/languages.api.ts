import { apiFetch } from "@/shared/lib/api";
import type {
  CreateLanguageData,
  LanguageCatalogItem,
  LanguageResponse,
  LanguagesResponse,
  UpdateLanguageData,
} from "./languages.api.type";

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Language request failed");
  }

  return result as T;
}

export async function getLanguageCatalog(): Promise<LanguageCatalogItem[]> {
  const response = await apiFetch("/reference/languages");
  const result = await handleResponse<LanguagesResponse>(response);

  return result.languages;
}

export async function createLanguage(data: CreateLanguageData): Promise<LanguageCatalogItem> {
  const response = await apiFetch("/reference/languages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<LanguageResponse>(response);

  return result.language;
}

export async function updateLanguage(
  id: string,
  data: UpdateLanguageData,
): Promise<LanguageCatalogItem> {
  const response = await apiFetch(`/reference/languages/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<LanguageResponse>(response);

  return result.language;
}

export async function deleteLanguage(id: string): Promise<void> {
  const response = await apiFetch(`/reference/languages/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to delete language");
  }
}
