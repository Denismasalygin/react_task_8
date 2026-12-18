import type { Employee } from "../model/types/employee.types";
import { apiFetch } from "@/shared/lib/api";
import type { EmployeeInput } from "../model/types/EmployeeInput.types";
import type { EmployeeResponse } from "../model/types/EmployeeResponse.types";
import { ApiErrorResponse } from "../model/types/ApiErrorResponse.types";

export async function createEmployee(data: EmployeeInput): Promise<Employee> {
  const response = await apiFetch("/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData: ApiErrorResponse | null = await response.json().catch(() => null);

    throw new Error(errorData?.message || "Failed to create employee");
  }

  const result: EmployeeResponse = await response.json();

  return result.user;
}
