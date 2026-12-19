import { useCallback, useMemo, useState } from "react";

import type { Cv, CvSortField, SortDirection } from "./cvs.type";

export function useCvsFilters(cvs: Cv[]) {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<CvSortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const filteredCvs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return cvs
      .filter(
        (cv) =>
          cv.name.toLowerCase().includes(query) ||
          cv.education.toLowerCase().includes(query) ||
          cv.description.toLowerCase().includes(query),
      )
      .sort((first, second) => {
        const comparison = first[sortField].localeCompare(second[sortField]);

        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [cvs, searchQuery, sortField, sortDirection]);

  const handleSort = useCallback(
    (field: CvSortField) => {
      if (sortField === field) {
        setSortDirection((previous) => (previous === "asc" ? "desc" : "asc"));
        return;
      }

      setSortField(field);
      setSortDirection("asc");
    },
    [sortField],
  );

  return {
    data: {
      filteredCvs,
    },
    state: {
      searchQuery,
      sortField,
      sortDirection,
    },
    handlers: {
      setSearchQuery,
      handleSort,
    },
  };
}
