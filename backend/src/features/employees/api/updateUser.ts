import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.types";

export interface UpdateUserData {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}

interface UpdateUserResponse {
  user: User;
}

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
