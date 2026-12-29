import { useMemo, useState } from "react";
import { useLocale } from "next-intl";

import type { Project } from "../api/projects.api.type";
import type { ProjectSortDirection } from "./projects.type";

export type ProjectSortField = "name" | "internal_name" | "domain" | "start_date" | "end_date";

export function useProjectsView(projects: Project[]) {
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState("");
  const [sort, setSort] = useState<{
    field: ProjectSortField;
    direction: ProjectSortDirection;
  } | null>(null);

  const displayedProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = projects.filter((project) =>
      [
        project.name,
        project.internal_name,
        project.domain,
        project.description,
        ...project.environment.map((skill) => skill.name),
      ].some((value) => value.toLowerCase().includes(query)),
    );

    if (!sort) return filtered;

    const { field, direction } = sort;
    const collator = new Intl.Collator(locale, { numeric: true, sensitivity: "base" });
    const sign = direction === "asc" ? 1 : -1;

    return filtered.sort((first, second) => {
      const left = first[field];
      const right = second[field];

      if (left === null || right === null) {
        if (left === right) return 0;
        return left === null ? 1 : -1;
      }

      if (field === "start_date" || field === "end_date") {
        const firstDay = left.slice(0, 10);
        const secondDay = right.slice(0, 10);
        return sign * firstDay.localeCompare(secondDay);
      }

      return sign * collator.compare(left, right);
    });
  }, [projects, searchQuery, sort, locale]);

  function handleSort(field: ProjectSortField) {
    setSort((previous) => {
      if (previous?.field !== field) return { field, direction: "asc" };
      return previous.direction === "asc" ? { field, direction: "desc" } : null;
    });
  }

  return { displayedProjects, searchQuery, setSearchQuery, sort, handleSort, locale };
}
