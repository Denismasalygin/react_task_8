import type { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";
import type { SortOrder } from "@/features/employees/model/SortOrder.enum";

export interface UseEmployeesDataParams {
  search: string;
  sortBy: EmployeeSortField | null;
  order: SortOrder;
  requestedPage: number;
  rowsPerPage: number;
  loadErrorMessage: string;
  onPageLoaded: (page: number) => void;
  onInvalidPage: (page: number) => void;
  refreshKey: number;
}
