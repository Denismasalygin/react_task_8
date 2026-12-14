import { apiFetch } from "@/shared/lib/api";

export async function deleteUser(userId: string): Promise<void> {
  const response = await apiFetch(`/users/${userId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete user");
  }
}
