import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.type";
import type { UpdateUserData, UpdateUserResponse } from "./updateUser.type";

export async function updateUser(userId: string, data: UpdateUserData): Promise<User> {
  const response = await apiFetch(`/users/${userId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update user");
  }

  const result: UpdateUserResponse = await response.json();

  return result.user;
}
