import type { Employee } from "../model/types/employee.types";
import { apiFetch } from "@/shared/lib/api";
import { EmployeeInput } from "../model/types/EmployeeInput.types";
import { EmployeeResponse } from "../model/types/EmployeeResponse.types";

export async function createEmployee(data: EmployeeInput): Promise<Employee> {
  const response = await apiFetch("/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create employee");
  }

  const result: EmployeeResponse = await response.json();

  return result.user;
}
