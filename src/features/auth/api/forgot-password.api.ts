import { API_URL } from "./api.config";
import type { ForgotPasswordResponse } from "./model/forgot-password-response.type";

export async function forgotPassword(
  email: string,
  locale: string,
): Promise<ForgotPasswordResponse> {
  const response = await fetch(`${API_URL}/auth/forgot-password`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, locale }),
  });

  if (!response.ok) {
    throw new Error("Password reset request failed");
  }

  return response.json();
}