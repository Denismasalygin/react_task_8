import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.types";

export interface CreateUserData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: "Employee" | "Admin";
  department_id?: string | null;
  position_id?: string | null;
}

interface CreateUserResponse {
  user: User;
}

export async function createUser(data: CreateUserData): Promise<User> {
  const response = await apiFetch("/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create user");
  }

  const result: CreateUserResponse = await response.json();

  return result.user;
}
