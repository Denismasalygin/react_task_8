import { useCallback, useEffect, useState } from "react";

import { getProjects } from "../api/projects.api";

import type { Project } from "../api/projects.api.type";

export function useProjectsData() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProjects = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const result = await getProjects();
      setProjects(result);
    } catch (error) {
      console.error("Failed to load project catalog:", error);
      setError("loadError");
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const fetchProjects = async () => {
      try {
        const result = await getProjects();

        if (isMounted) {
          setProjects(result);
        }
      } catch (error) {
        console.error("Failed to load project catalog:", error);

        if (isMounted) {
          setError("loadError");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return {
    projects,
    isLoading,
    error,
    loadProjects,
    setError,
  };
}
