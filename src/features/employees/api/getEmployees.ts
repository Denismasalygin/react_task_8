import { apiFetch } from "@/shared/lib/api";
import { EmployeeQueryParam } from "../model/employee-query-param.enum";
import type { GetEmployeesParams } from "../model/types/employees-query.types";
import type { GetEmployeesResponse } from "../model/types/GetEmployeesResponse.types";

export async function getEmployees(params: GetEmployeesParams): Promise<GetEmployeesResponse> {
  const searchParams = new URLSearchParams();

  if (params.search?.trim()) {
    searchParams.set(EmployeeQueryParam.Search, params.search.trim());
  }

  if (params.sortBy) {
    searchParams.set(EmployeeQueryParam.SortBy, params.sortBy);
  }

  if (params.order) {
    searchParams.set(EmployeeQueryParam.Order, params.order);
  }

  searchParams.set(EmployeeQueryParam.Page, String(params.page));
  searchParams.set(EmployeeQueryParam.Limit, String(params.limit));

  const response = await apiFetch(`/users?${searchParams.toString()}`);

  if (!response.ok) {
    throw new Error("Failed to fetch employees");
  }

  return response.json();
}
