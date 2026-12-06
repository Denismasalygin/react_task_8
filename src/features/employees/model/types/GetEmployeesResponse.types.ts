import type { Employee } from "./employee.types";
import { EmployeesPagination } from "./EmployeesPagination.types";

export interface GetEmployeesResponse {
  users: Employee[];
  pagination: EmployeesPagination;
}
