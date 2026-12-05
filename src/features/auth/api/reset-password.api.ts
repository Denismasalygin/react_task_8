import { API_URL } from "./api.config";
import type { ResetPasswordCredentials } from "./types/reset-password-credentials.types";

export async function resetPassword(credentials: ResetPasswordCredentials): Promise<void> {
  const response = await fetch(`${API_URL}/reset-password`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.message || "Password reset failed");
  }
}
