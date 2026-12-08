import { AuthResponse } from "./auth-response.types";
import { authRequest } from "./auth-request";
import { LoginCredentials } from "./auth.types";

export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  return authRequest("login", credentials);
}
