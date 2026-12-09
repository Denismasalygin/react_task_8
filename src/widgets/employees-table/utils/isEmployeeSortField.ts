import { EmployeeSortField } from "@/features/employees/model/employee-sort-field.enum";

export function isEmployeeSortField(value: string): value is EmployeeSortField {
  return Object.values(EmployeeSortField).includes(value as EmployeeSortField);
}
