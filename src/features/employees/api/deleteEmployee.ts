import { apiFetch } from "@/shared/lib/api";
import { ApiErrorResponse } from "../model/types/ApiErrorResponse.types";

export async function deleteEmployee(id: string): Promise<void> {
  const response = await apiFetch(`/users/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    const errorData: ApiErrorResponse | null = await response.json().catch(() => null);

    throw new Error(errorData?.message || "Failed to delete employee");
  }
}
