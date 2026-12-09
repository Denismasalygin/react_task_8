import { AuthResponse } from "./auth-response.types";
import { authRequest } from "./auth-request";
import { LoginCredentials } from "./types/auth-credentials.types";

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  return authRequest("api/auth/login", credentials);
}
