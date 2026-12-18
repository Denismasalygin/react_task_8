import { useCallback, useEffect, useState } from "react";

import { getEmployees } from "@/features/employees/api/getEmployees";

import type { Employee } from "@/features/employees/model/types/employee.types";
import type { GetEmployeesResponse } from "@/features/employees/model/types/GetEmployeesResponse.types";
import { DEFAULT_PAGE } from "../constants";
import { UseEmployeesDataParams } from "../model/UseEmployeesDataParams.types";

export function useEmployeesData({
  search,
  sortBy,
  order,
  requestedPage,
  rowsPerPage,
  loadErrorMessage,
  onPageLoaded,
  onInvalidPage,
  refreshKey,
}: UseEmployeesDataParams) {
  const [employees, setEmployees] = useState<Employee[]>([]);

  const [pagination, setPagination] = useState<GetEmployeesResponse["pagination"]>({
    page: 1,
    limit: rowsPerPage,
    total: 0,
    totalPages: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadEmployees = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await getEmployees({
          search,
          sortBy: sortBy ?? undefined,
          order,
          page: requestedPage + 1,
          limit: rowsPerPage,
        });

        if (cancelled) return;

        const lastPage = Math.max(response.pagination.totalPages - 1, DEFAULT_PAGE);

        if (requestedPage > lastPage) {
          onInvalidPage(lastPage);
          return;
        }

        setEmployees(response.users);
        setPagination(response.pagination);
        onPageLoaded(requestedPage);
      } catch {
        if (cancelled) return;

        setError(loadErrorMessage);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    void loadEmployees();

    return () => {
      cancelled = true;
    };
  }, [
    search,
    sortBy,
    order,
    requestedPage,
    rowsPerPage,
    reloadKey,
    loadErrorMessage,
    onPageLoaded,
    onInvalidPage,
    refreshKey,
  ]);

  const handleRetry = useCallback(() => {
    setReloadKey((current) => current + 1);
  }, []);

  return {
    employees,
    pagination,
    loading,
    error,
    handleRetry,
  };
}
