import { useMemo, useState } from "react";
import { useLocale } from "next-intl";
import type { SortField, SortOrder, CatalogRow } from "./skillCatalog.type";
export function useSkillFilters(skillsWithCategories: CatalogRow[]) {
  const locale = useLocale();
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<SortField>("type");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder((previous) => (previous === "asc" ? "desc" : "asc"));
      return;
    }

    setSortField(field);
    setSortOrder("asc");
  };

  const filteredSkills = useMemo(() => {
    const value = search.trim().toLowerCase();

    return skillsWithCategories
      .filter((skill) =>
        [skill.name, skill.typeName, skill.categoryName].some((item) =>
          item.toLowerCase().includes(value),
        ),
      )
      .sort((a, b) => {
        const field =
          sortField === "name" ? "name" : sortField === "type" ? "typeName" : "categoryName";

        const result = a[field].localeCompare(b[field], locale, {
          sensitivity: "base",
          numeric: true,
        });

        return sortOrder === "asc" ? result : -result;
      });
  }, [skillsWithCategories, search, sortField, sortOrder, locale]);

  return { search, setSearch, filteredSkills, sortOrder, sortField, handleSort };
}
