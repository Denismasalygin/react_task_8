import { useMemo, useState } from "react";

import type { Project } from "../api/projects.api.type";
import type { ProjectSortDirection } from "./projects.type";

export function useProjectsView(projects: Project[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortDirection, setSortDirection] = useState<ProjectSortDirection>("desc");

  const displayedProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects
      .filter((project) =>
        [
          project.name,
          project.internal_name,
          project.domain,
          project.description,
          ...project.environment.map((skill) => skill.name),
        ].some((value) => value.toLowerCase().includes(query)),
      )
      .sort((first, second) => {
        const comparison = first.name.localeCompare(second.name);
        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [projects, searchQuery, sortDirection]);

  const handleSort = () => {
    setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
  };

  return {
    displayedProjects,
    searchQuery,
    sortDirection,
    setSearchQuery,
    handleSort,
  };
}
