import type { AuthResponse } from "./model/auth-response.type";
import { apiFetch } from "@/shared/lib/api";
import type { User } from "@/entities/user/model/user.type";

export async function getCurrentUser(): Promise<User> {
  const response = await apiFetch("/auth/me");

  if (!response.ok) {
    throw new Error("Session is invalid or expired");
  }

  const data: AuthResponse = await response.json();

  return data.user;
}
