import { useState } from "react";

import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import { SortOrder } from "@/features/employees/model/SortOrder.enum";

export function useEmployeesSorting() {
  const [sortBy, setSortBy] = useState<EmployeeSortField>(EmployeeSortField.FirstName);

  const [order, setOrder] = useState<SortOrder>(SortOrder.Asc);

  const handleSort = (field: EmployeeSortField) => {
    if (sortBy !== field) {
      setSortBy(field);
      setOrder(SortOrder.Asc);
      return;
    }

    setOrder((currentOrder) => (currentOrder === SortOrder.Asc ? SortOrder.Desc : SortOrder.Asc));
  };

  return {
    sortBy,
    order,
    handleSort,
  };
}
