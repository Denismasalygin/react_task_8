import { ForgotPasswordResponse, ResetPasswordCredentials } from "./auth.types";
import { API_URL } from "./api.config";

export async function forgotPassword(email: string): Promise<ForgotPasswordResponse> {
  const response = await fetch(`${API_URL}/forgot-password`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  if (!response.ok) {
    throw new Error("Password reset request failed");
  }

  return response.json();
}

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
