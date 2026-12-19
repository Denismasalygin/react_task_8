import { useCallback, useEffect, useRef, useState } from "react";

import { getUserById } from "@/features/employees/api/getUserById";
import { getLanguageCatalog } from "../api/languages.api";

import type { ProfileLanguage, Proficiency } from "./languages.type";

export function useEmployeeLanguagesData(userId: string) {
  const [languages, setLanguages] = useState<ProfileLanguage[]>([]);
  const [languageCatalog, setLanguageCatalog] = useState<string[]>([]);

  const isMounted = useRef(false);

  const loadLanguages = useCallback(async () => {
    const [employee, catalog] = await Promise.all([getUserById(userId), getLanguageCatalog()]);

    const employeeLanguages: ProfileLanguage[] = (employee.profile?.languages ?? []).map(
      (language) => ({
        id: language.id,
        name: language.name,
        proficiency: language.proficiency as Proficiency,
      }),
    );

    if (!isMounted.current) return;

    setLanguages(employeeLanguages);
    setLanguageCatalog(catalog.map((language) => language.name));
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
