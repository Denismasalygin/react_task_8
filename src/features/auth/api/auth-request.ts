import { API_URL } from "./api.config";
import { AuthApiError } from "./auth.errors";
import type { AuthResponse } from "./model/auth-response.type";
import type { LoginCredentials, SignupCredentials } from "./model/auth-credentials.type";

export async function authRequest(
  endpoint: string,
  credentials?: LoginCredentials | SignupCredentials,
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/auth/${endpoint}`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    ...(credentials && {
      body: JSON.stringify(credentials),
    }),
  });

  if (!response.ok) {
    if (response.status === 409) {
      throw new AuthApiError("EMAIL_ALREADY_USED");
    }

    if (response.status === 401) {
      throw new AuthApiError("INVALID_CREDENTIALS");
    }

    throw new Error("Authentication request failed");
  }

  return response.json();
}
