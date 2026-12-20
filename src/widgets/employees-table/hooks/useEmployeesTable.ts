import { useTranslations } from "next-intl";
import { useEmployeeSearch } from "./useEmployeeSearch";
import { useEmployeesSorting } from "./useEmployeesSorting";
import { useEmployeesPagination } from "./useEmployeesPagination";
import { useEmployeesData } from "./useEmployeesData";

import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";

export function useEmployeesTable(refreshKey: number) {
  const t = useTranslations("Employees");

  const { searchInput, search, handleSearchInputChange } = useEmployeeSearch();

  const { sortBy, order, handleSort: changeSort } = useEmployeesSorting();

  const {
    page,
    requestedPage,
    rowsPerPage,
    handlePageChange: requestPage,
    handleRowsPerPageChange,
    resetRequestedPage,
    setRequestedPage,
    setLoadedPage,
  } = useEmployeesPagination();

  const { employees, pagination, loading, error, handleRetry } = useEmployeesData({
    search,
    sortBy,
    order,
    requestedPage,
    rowsPerPage,
    loadErrorMessage: t("loadError"),
    onPageLoaded: setLoadedPage,
    onInvalidPage: setRequestedPage,
    refreshKey,
  });

  const handleSearchChange = (value: string) => {
    handleSearchInputChange(value);
    resetRequestedPage();
  };

  const handleSort = (field: EmployeeSortField) => {
    changeSort(field);
    resetRequestedPage();
  };

  const handlePageChange = (_event: unknown, newPage: number) => {
    requestPage(newPage, loading);
  };

  return {
    employees,
    pagination,

    searchInput,
    handleSearchChange,

    sortBy,
    order,
    handleSort,

    page,
    rowsPerPage,
    handlePageChange,
    handleRowsPerPageChange,

    loading,
    error,
    handleRetry,
  };
}
