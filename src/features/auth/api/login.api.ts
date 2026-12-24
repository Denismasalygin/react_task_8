import { authRequest } from "./auth-request";
import type { AuthResponse } from "./model/auth-response.type";
import type { LoginCredentials } from "./model/auth-credentials.type";

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  return authRequest("login", credentials);
}
