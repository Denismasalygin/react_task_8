import { useEffect, useMemo, useState } from "react";

import {
  addCvProject,
  deleteCvProject,
  getProjects,
  updateCvProject,
} from "../api/cv-projects.api";

import type {
  AvailableProject,
  CvProject,
  CvProjectDisplay,
  CvProjectFormValues,
  CvProjectSortDirection,
} from "./cv-projects.type";

import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api.type";

const formatDate = (value: string) => new Date(value).toISOString();

function projectDetails(values: CvProjectFormValues) {
  return {
    start_date: formatDate(values.startDate),
    end_date: values.endDate ? formatDate(values.endDate) : null,
    responsibilities: values.responsibilities
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean)
      .join("\n"),
  };
}
export function useCvProjects(cvId: string, projects: CvProject[], onUpdated: (cv: Cv) => void) {
  const [availableProjects, setAvailableProjects] = useState<AvailableProject[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortDirection, setSortDirection] = useState<CvProjectSortDirection>("desc");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    getProjects()
      .then((result) => {
        if (isActive) {
          setAvailableProjects(result);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setError(error instanceof Error ? error.message : "Failed to load projects");
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const availableProjectsForCv = useMemo(() => {
    const usedProjectIds = new Set(projects.map((item) => item.projectId));

    return availableProjects.filter((item) => !usedProjectIds.has(item.id));
  }, [availableProjects, projects]);

  const displayedProjects = useMemo<CvProjectDisplay[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects
      .map((participation) => {
        const project = availableProjects.find((item) => item.id === participation.projectId);

        if (!project) return null;

        return {
          ...participation,
          project,
        };
      })
      .filter((item): item is CvProjectDisplay => item !== null)
      .filter(({ project, responsibilities }) => {
        return (
          project.name.toLowerCase().includes(query) ||
          project.internal_name.toLowerCase().includes(query) ||
          project.domain.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          responsibilities.some((item) => item.toLowerCase().includes(query))
        );
      })
      .sort((first, second) => {
        const firstDate = first.endDate ?? "9999-12-31";
        const secondDate = second.endDate ?? "9999-12-31";
        const comparison = firstDate.localeCompare(secondDate);

        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [projects, availableProjects, searchQuery, sortDirection]);

  const handleSortByEndDate = () => {
    setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
  };

  const handleAddProject = async (values: CvProjectFormValues) => {
    setError("");

    try {
      const existing = projects.find((item) => item.projectId === values.projectId);
      if (existing) {
        onUpdated(await updateCvProject(cvId, existing.id, projectDetails(values)));
        return;
      }
      const cv = await addCvProject(cvId, {
        projectId: values.projectId,
      });

      onUpdated(cv);
      const addedProject = cv.projects.find((project) => project.project_id === values.projectId);

      if (!addedProject) {
        throw new Error("Added project was not returned by the server");
      }

      const updatedCv = await updateCvProject(cvId, addedProject.id, projectDetails(values));

      onUpdated(updatedCv);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to add project");
      throw error;
    }
  };

  const handleUpdateProject = async (participationId: string, values: CvProjectFormValues) => {
    setError("");

    try {
      const cv = await updateCvProject(cvId, participationId, projectDetails(values));

      onUpdated(cv);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to update project");
      throw error;
    }
  };

  const handleDeleteProject = async (participationId: string) => {
    setError("");

    try {
      const cv = await deleteCvProject(cvId, participationId);
      onUpdated(cv);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete project");
    }
  };

  return {
    data: {
      projects: displayedProjects,
      availableProjects: availableProjectsForCv,
    },
    state: {
      searchQuery,
      sortDirection,
      isLoading,
      error,
    },
    handlers: {
      setSearchQuery,
      handleSortByEndDate,
      handleAddProject,
      handleUpdateProject,
      handleDeleteProject,
    },
  };
}
