import type { Department } from "../model/departments.type";

export interface DepartmentsResponse {
  departments: Department[];
}

export interface DepartmentResponse {
  department: Department;
}
