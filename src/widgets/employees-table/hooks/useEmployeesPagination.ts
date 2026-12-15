import { useCallback, useState } from "react";
import type { ChangeEvent } from "react";
import { DEFAULT_PAGE, DEFAULT_ROWS_PER_PAGE } from "../constants";

export function useEmployeesPagination() {
  const [page, setPage] = useState(DEFAULT_PAGE);
  const [requestedPage, setRequestedPage] = useState(DEFAULT_PAGE);
  const [rowsPerPage, setRowsPerPage] = useState(DEFAULT_ROWS_PER_PAGE);

  const handlePageChange = (newPage: number, loading: boolean) => {
    if (loading || newPage === page) return;

    setRequestedPage(newPage);
  };

  const handleRowsPerPageChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRowsPerPage(Number(event.target.value));
    setRequestedPage(DEFAULT_PAGE);
  };

  const resetRequestedPage = useCallback(() => {
    setRequestedPage(DEFAULT_PAGE);
  }, []);

  const setLoadedPage = useCallback((loadedPage: number) => {
    setPage(loadedPage);
  }, []);

  return {
    page,
    requestedPage,
    rowsPerPage,
    handlePageChange,
    handleRowsPerPageChange,
    resetRequestedPage,
    setRequestedPage,
    setLoadedPage,
  };
}
