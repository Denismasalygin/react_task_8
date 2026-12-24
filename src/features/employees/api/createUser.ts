import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.type";
import type { CreateUserData, CreateUserResponse } from "./createUser.type";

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
