import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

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
} from "./cv-projects.types";

import type { Cv } from "@/features/cvs/cvs-section/api/cvs.api";

const mapCvProjects = (cv: Cv): CvProject[] =>
  cv.projects.map((project) => ({
    id: project.id,
    projectId: project.project_id,
    startDate: project.start_date,
    endDate: project.end_date,
    responsibilities: project.responsibilities
      ? project.responsibilities.split("\n").filter(Boolean)
      : [],
  }));

const formatDate = (value: string) => new Date(value).toISOString();

export function useCvProjects(
  cvId: string,
  projects: CvProject[],
  setProjects: Dispatch<SetStateAction<CvProject[]>>,
) {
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
      const cv = await addCvProject(cvId, {
        projectId: values.projectId,
      });

      const addedProject = cv.projects.find((project) => project.project_id === values.projectId);

      if (!addedProject) {
        throw new Error("Added project was not returned by the server");
      }

      const updatedCv = await updateCvProject(cvId, addedProject.id, {
        start_date: formatDate(values.startDate),
        end_date: values.endDate ? formatDate(values.endDate) : null,
        responsibilities: values.responsibilities
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
          .join("\n"),
      });

      setProjects(mapCvProjects(updatedCv));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to add project");
      throw error;
    }
  };

  const handleUpdateProject = async (participationId: string, values: CvProjectFormValues) => {
    setError("");

    try {
      const cv = await updateCvProject(cvId, participationId, {
        start_date: formatDate(values.startDate),
        end_date: values.endDate ? formatDate(values.endDate) : null,
        responsibilities: values.responsibilities
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean)
          .join("\n"),
      });

      setProjects(mapCvProjects(cv));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to update project");
      throw error;
    }
  };

  const handleDeleteProject = async (participationId: string) => {
    setError("");

    try {
      const cv = await deleteCvProject(cvId, participationId);
      setProjects(mapCvProjects(cv));
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete project");
      throw error;
    }
  };

  return {
    projects: displayedProjects,
    availableProjects: availableProjectsForCv,
    searchQuery,
    sortDirection,
    isLoading,
    error,
    setSearchQuery,
    handleSortByEndDate,
    handleAddProject,
    handleUpdateProject,
    handleDeleteProject,
  };
}
