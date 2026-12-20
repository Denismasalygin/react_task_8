import { apiFetch } from "@/shared/lib/api";
import type { EmployeeProfile, GetUserByIdResponse } from "./getUserById.type";

export async function getUserById(id: string): Promise<EmployeeProfile> {
  const response = await apiFetch(`/users/${encodeURIComponent(id)}`);

  if (!response.ok) {
    throw new Error("Failed to fetch employee");
  }

  const data: GetUserByIdResponse = await response.json();

  return data.user;
}
