import { useMemo, useState } from "react";
import { useEmployeeSearch } from "./useEmployeeSearch";
import { useEmployeesData } from "./useEmployeesData";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.types";
import { SortOrder } from "@/features/employees/model/SortOrder.types";

export function useEmployeesTable() {
  const { searchInput, search, handleSearchInputChange } = useEmployeeSearch();

  const { employees, loading, error, handleRetry } = useEmployeesData({ search });

  const [sortBy, setSortBy] = useState<EmployeeSortField | null>(null);
  const [order, setOrder] = useState<SortOrder>(SortOrder.Asc);

  const handleSort = (field: EmployeeSortField) => {
    if (sortBy !== field) {
      setSortBy(field);
      setOrder(SortOrder.Asc);
      return;
    }

    if (order === SortOrder.Asc) {
      setOrder(SortOrder.Desc);
      return;
    }

    setSortBy(null);
    setOrder(SortOrder.Asc);
  };

  const sortedEmployees = useMemo(() => {
    if (!sortBy) return employees;

    return [...employees].sort((a, b) => {
      let firstValue = "";
      let secondValue = "";

      switch (sortBy) {
        case EmployeeSortField.FirstName:
          firstValue = a.profile?.first_name ?? "";
          secondValue = b.profile?.first_name ?? "";
          break;
        case EmployeeSortField.LastName:
          firstValue = a.profile?.last_name ?? "";
          secondValue = b.profile?.last_name ?? "";
          break;
        case EmployeeSortField.Email:
          firstValue = a.email;
          secondValue = b.email;
          break;
        case EmployeeSortField.Department:
          firstValue = a.department?.name ?? "";
          secondValue = b.department?.name ?? "";
          break;
        case EmployeeSortField.Position:
          firstValue = a.position?.name ?? "";
          secondValue = b.position?.name ?? "";
          break;
      }

      const result = firstValue.localeCompare(secondValue, "ru");
      return order === SortOrder.Asc ? result : -result;
    });
  }, [employees, sortBy, order]);

  const handleSearchChange = (value: string) => {
    handleSearchInputChange(value);
  };

  return {
    employees: sortedEmployees,
    searchInput,
    handleSearchChange,
    sortBy,
    order,
    handleSort,
    loading,
    error,
    handleRetry,
  };
}
