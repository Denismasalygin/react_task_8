import { authRequest } from "./auth-request";
import type { AuthResponse } from "./auth-response.types";
import type { LoginCredentials } from "./types/auth-credentials.types";

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  return authRequest("api/auth/login", credentials);
}
