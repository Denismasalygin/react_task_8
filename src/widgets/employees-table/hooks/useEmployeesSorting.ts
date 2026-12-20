import { useCallback, useState } from "react";
import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import { SortOrder } from "@/features/employees/model/SortOrder.enum";

export function useEmployeesSorting() {
  const [sortBy, setSortBy] = useState<EmployeeSortField | null>(null);
  const [order, setOrder] = useState<SortOrder>(SortOrder.Asc);

  const handleSort = useCallback(
    (field: EmployeeSortField) => {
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
    },
    [sortBy, order],
  );

  return {
    sortBy,
    order,
    handleSort,
  };
}
