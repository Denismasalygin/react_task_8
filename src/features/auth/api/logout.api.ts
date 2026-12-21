import { API_URL } from "./api.config";
import type { LogoutResponse } from "./logout-response.types";

export async function logout(): Promise<LogoutResponse> {
  const response = await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Logout request failed");
  }

  return response.json();
}
