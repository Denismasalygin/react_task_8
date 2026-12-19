import type { UseCvDetailsDataOptions } from "./useCvDetailsData.type";
import { useEffect, useMemo, useState } from "react";

import { getCvById } from "../../cvs-section/api/cvs.api";
import type { Cv as BackendCv } from "../../cvs-section/api/cvs.api.type";

import { getSkillCategories } from "@/features/skills/api/skills.api";
import { mapCvSkills } from "../../cv-skills/model/cv-skills.utils";
import type { SkillGroup } from "@/entities/skill/skills.type";
import { mapCvProjects, mapCvProjectsForDisplay } from "./cv-details.utils";

export function useCvDetailsData({ cvId, onLoaded }: UseCvDetailsDataOptions) {
  const [cv, setCv] = useState<BackendCv | null>(null);
  const [skills, setSkills] = useState<SkillGroup[]>([]);
  const projects = useMemo(() => mapCvProjects(cv?.projects ?? []), [cv]);

  const [loadedCvId, setLoadedCvId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    Promise.all([getCvById(cvId), getSkillCategories().catch(() => [])])
      .then(([result, categories]) => {
        if (isCancelled) return;

        setCv(result);
        setSkills(mapCvSkills(result, categories));

        onLoaded({
          name: result.name,
          education: result.education ?? "",
          description: result.description ?? "",
        });

        setError(null);
        setLoadedCvId(cvId);
      })
      .catch((requestError) => {
        if (isCancelled) return;

        setError(requestError instanceof Error ? requestError.message : "Failed to load CV");
        setLoadedCvId(cvId);
      });

    return () => {
      isCancelled = true;
    };
  }, [cvId, onLoaded]);

  const displayedProjects = useMemo(() => (cv ? mapCvProjectsForDisplay(cv.projects) : []), [cv]);

  return {
    data: {
      cv,
      projects,
      skills,
      displayedProjects,
      isLoading: loadedCvId !== cvId,
      error: loadedCvId === cvId ? error : null,
    },
    handlers: {
      setCv,
      setSkills,
    },
  };
}
