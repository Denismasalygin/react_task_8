import { apiFetch } from "@/shared/lib/api";
import type { EmployeeRelation } from "../model/types/EmployeeRelation.types";
import type { GetDepartmentsResponse } from "../model/types/GetDepartmentsResponse.types";

export async function getDepartments(signal?: AbortSignal): Promise<EmployeeRelation[]> {
  const response = await apiFetch("/reference/departments", { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch departments");
  }

  const result: GetDepartmentsResponse = await response.json();

  return result.departments;
}
