import { authRequest } from "./auth-request";
import type { AuthResponse } from "./auth-response.types";
import type { SignupCredentials } from "./types/auth-credentials.types";

export async function signup(credentials: SignupCredentials): Promise<AuthResponse> {
  return authRequest("api/auth/signup", credentials);
}
