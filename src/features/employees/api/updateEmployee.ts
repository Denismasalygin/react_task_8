import { apiFetch } from "@/shared/lib/api";
import type { Employee } from "../model/types/employee.types";
import type { EmployeeUpdateInput } from "../model/types/EmployeeUpdateInput.types";
import { UpdateEmployeeResponse } from "../model/types/UpdateEmployeeResponse.types";

export async function updateEmployee(id: string, data: EmployeeUpdateInput): Promise<Employee> {
  const response = await apiFetch(`/users/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update employee");
  }

  const result: UpdateEmployeeResponse = await response.json();

  return result.user;
}
