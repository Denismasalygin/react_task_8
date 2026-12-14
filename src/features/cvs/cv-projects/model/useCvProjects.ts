import { useMemo, useState } from "react";

import type { Dispatch, SetStateAction } from "react";

import { AVAILABLE_PROJECTS_MOCK } from "./cv-projects.mock";

import type {
  CvProject,
  CvProjectDisplay,
  CvProjectFormValues,
  CvProjectSortDirection,
} from "./cv-projects.types";

export function useCvProjects(
  projects: CvProject[],
  setProjects: Dispatch<SetStateAction<CvProject[]>>,
) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortDirection, setSortDirection] = useState<CvProjectSortDirection>("desc");

  const availableProjects = useMemo(() => {
    const usedProjectIds = new Set(projects.map((item) => item.projectId));

    return AVAILABLE_PROJECTS_MOCK.filter((item) => !usedProjectIds.has(item.id));
  }, [projects]);

  const displayedProjects = useMemo<CvProjectDisplay[]>(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects
      .map((participation) => {
        const project = AVAILABLE_PROJECTS_MOCK.find((item) => item.id === participation.projectId);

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
  }, [projects, searchQuery, sortDirection]);

  const handleSortByEndDate = () => {
    setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
  };

  const handleAddProject = (values: CvProjectFormValues) => {
    const newProject: CvProject = {
      id: crypto.randomUUID(),
      projectId: values.projectId,
      startDate: values.startDate,
      endDate: values.endDate || null,
      responsibilities: values.responsibilities
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    setProjects((previous) => [...previous, newProject]);
  };

  const handleUpdateProject = (participationId: string, values: CvProjectFormValues) => {
    setProjects((previous) =>
      previous.map((item) =>
        item.id === participationId
          ? {
              ...item,
              startDate: values.startDate,
              endDate: values.endDate || null,
              responsibilities: values.responsibilities
                .split("\n")
                .map((responsibility) => responsibility.trim())
                .filter(Boolean),
            }
          : item,
      ),
    );
  };

  const handleDeleteProject = (participationId: string) => {
    setProjects((previous) => previous.filter((item) => item.id !== participationId));
  };

  return {
    projects: displayedProjects,
    availableProjects,
    searchQuery,
    sortDirection,
    setSearchQuery,
    handleSortByEndDate,
    handleAddProject,
    handleUpdateProject,
    handleDeleteProject,
  };
}
