import { apiFetch } from "@/shared/lib/api";
import type { Employee } from "../model/types/employee.types";
import type { EmployeeUpdateInput } from "../model/types/EmployeeUpdateInput.types";
import type { UpdateEmployeeResponse } from "../model/types/UpdateEmployeeResponse.types";
import { ApiErrorResponse } from "../model/types/ApiErrorResponse.types";

export async function updateEmployee(id: string, data: EmployeeUpdateInput): Promise<Employee> {
  const response = await apiFetch(`/users/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData: ApiErrorResponse | null = await response.json().catch(() => null);

    throw new Error(errorData?.message || "Failed to update employee");
  }

  const result: UpdateEmployeeResponse = await response.json();

  return result.user;
}
