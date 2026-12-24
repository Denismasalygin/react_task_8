import { useEffect, useState } from "react";

import { getSkillCatalog, getSkillCategories } from "@/features/skills/api/skills.api";

import type { CvSkillsDataOptions, CvSkillsData } from "./cv-skills.type";

import { getCvById } from "../../cvs-section/api/cvs.api";

import { mapCvSkills } from "./cv-skills.utils";

export function useCvSkillsData({ cvId, setGroups }: CvSkillsDataOptions): CvSkillsData {
  const [skillCatalog, setSkillCatalog] = useState<CvSkillsData["skillCatalog"]>([]);
  const [categories, setCategories] = useState<CvSkillsData["categories"]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    Promise.all([getCvById(cvId), getSkillCatalog(), getSkillCategories()])
      .then(([cv, catalog, categoryList]) => {
        if (isCancelled) return;

        setSkillCatalog(catalog);
        setCategories(categoryList);
        setGroups(mapCvSkills(cv, categoryList));
        setError(null);
      })
      .catch((error) => {
        if (isCancelled) return;

        setError(error instanceof Error ? error.message : "Failed to load CV skills");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [cvId, setGroups]);

  return {
    skillCatalog,
    categories,
    isLoading,
    error,
  };
}
