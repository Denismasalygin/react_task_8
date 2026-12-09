import { EmployeeSortField } from "../employee-sort-field.enum";
import { SortOrder } from "../SortOrder.enum";

export interface GetEmployeesParams {
  search?: string;
  sortBy?: EmployeeSortField;
  order?: SortOrder;
  page: number;
  limit: number;
}
