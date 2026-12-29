import { apiFetch } from "@/shared/lib/api";

import type {
  CreateDepartmentData,
  UpdateDepartmentData,
  Department,
} from "../model/departments.type";

import type { DepartmentsResponse, DepartmentResponse } from "./departments.api.type";

async function handleResponse<T>(response: Response): Promise<T> {
  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Department request failed");
  }

  return result as T;
}

export async function getDepartmentCatalog(): Promise<Department[]> {
  const response = await apiFetch("/reference/departments");
  const result = await handleResponse<DepartmentsResponse>(response);

  return result.departments;
}

export async function createDepartment(data: CreateDepartmentData): Promise<Department> {
  const response = await apiFetch("/reference/departments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<DepartmentResponse>(response);

  return result.department;
}

export async function updateDepartment(
  id: string,
  data: UpdateDepartmentData,
): Promise<Department> {
  const response = await apiFetch(`/reference/departments/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await handleResponse<DepartmentResponse>(response);

  return result.department;
}

export async function deleteDepartment(id: string): Promise<void> {
  const response = await apiFetch(`/reference/departments/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const result = await response.json();
    throw new Error(result.message || "Failed to delete department");
  }
}
