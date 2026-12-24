import { useCallback, useMemo, useState } from "react";

import { useLocale } from "next-intl";

import type { Cv, CvSortField, SortDirection } from "./cvs.type";

export function useCvsFilters(cvs: Cv[]) {
  const locale = useLocale();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<CvSortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const filteredCvs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const { compare } = new Intl.Collator(locale, { numeric: true, sensitivity: "base" });

    return cvs
      .filter(
        (cv) =>
          cv.name.toLowerCase().includes(query) ||
          cv.education.toLowerCase().includes(query) ||
          cv.description.toLowerCase().includes(query),
      )
      .sort((first, second) => {
        const comparison = compare(first[sortField].trim(), second[sortField].trim());

        return sortDirection === "asc" ? comparison : -comparison;
      });
  }, [cvs, locale, searchQuery, sortField, sortDirection]);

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
