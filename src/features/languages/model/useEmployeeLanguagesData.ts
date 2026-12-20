import { useCallback, useEffect, useRef, useState } from "react";

import { getUserById } from "@/features/employees/api/getUserById";
import { getLanguageCatalog } from "../api/languages.api";

import type { LanguageCatalogItem } from "../api/languages.api.type";
import type { ProfileLanguage, Proficiency } from "./languages.type";

export function useEmployeeLanguagesData(userId: string) {
  const [languages, setLanguages] = useState<ProfileLanguage[]>([]);
  const [languageCatalog, setLanguageCatalog] = useState<LanguageCatalogItem[]>([]);

  const isMounted = useRef(false);

  const loadLanguages = useCallback(async () => {
    const [employee, catalog] = await Promise.all([getUserById(userId), getLanguageCatalog()]);

    const catalogById = new Map(catalog.map((language) => [language.id, language.name]));

    const employeeLanguages: ProfileLanguage[] = (employee.profile?.languages ?? []).map(
      (language) => ({
        id: language.id,
        name: catalogById.get(language.language_id) ?? "Unknown language",
        proficiency: language.proficiency as Proficiency,
      }),
    );

    if (!isMounted.current) return;

    setLanguages(employeeLanguages);
    setLanguageCatalog(catalog);
  }, [userId]);

  useEffect(() => {
    isMounted.current = true;

    loadLanguages().catch((error) => {
      if (isMounted.current) {
        console.error("Failed to load employee languages:", error);
      }
    });

    return () => {
      isMounted.current = false;
    };
  }, [loadLanguages]);

  return {
    data: { languages, languageCatalog },
    handlers: { setLanguages, loadLanguages },
  };
}
