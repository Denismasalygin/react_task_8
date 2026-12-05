import type { Employee } from "./employee.types";
import { EmployeeSortField } from "../employee-sort-field.enum";

export type SortOrder = "asc" | "desc";

export interface GetEmployeesParams {
    search?: string;
    sortBy?: EmployeeSortField;
    order?: SortOrder;
    page: number;
    limit: number;
}

export interface EmployeesPagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface GetEmployeesResponse {
    users: Employee[];
    pagination: EmployeesPagination;
}
