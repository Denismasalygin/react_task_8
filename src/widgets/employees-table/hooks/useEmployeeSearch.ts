import { useEffect, useState } from "react";

import { SEARCH_DEBOUNCE_DELAY } from "../constants";

export function useEmployeeSearch() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setSearch(searchInput.trim());
    }, SEARCH_DEBOUNCE_DELAY);

    return () => window.clearTimeout(timeout);
  }, [searchInput]);

  const handleSearchInputChange = (value: string) => {
    setSearchInput(value);
  };

  return {
    searchInput,
    search,
    handleSearchInputChange,
  };
}
