import { apiFetch } from "@/shared/lib/api";

export async function deleteEmployee(id: string): Promise<void> {
  const response = await apiFetch(`/users/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete employee");
  }
}
