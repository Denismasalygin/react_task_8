import { apiFetch } from "@/shared/lib/api";

export interface Department {
  id: string;
  name: string;
}

interface GetDepartmentsResponse {
  departments: Department[];
}

export async function getDepartments(): Promise<Department[]> {
  const response = await apiFetch("/departments");

  if (!response.ok) {
    throw new Error("Failed to fetch departments");
  }

  const data: GetDepartmentsResponse = await response.json();

  return data.departments;
}
