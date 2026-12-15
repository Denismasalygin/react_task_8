import type { MouseEventHandler } from "react";
import type { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import type { SortOrder } from "@/features/employees/model/SortOrder.enum";

export interface EmployeeSortLabelProps {
  label: string;
  field: EmployeeSortField;
  sortBy: EmployeeSortField | null;
  order: SortOrder;
  onSortClick: MouseEventHandler<HTMLElement>;
}
