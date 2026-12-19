import { authRequest } from "./auth-request";
import type { AuthResponse } from "./model/auth-response.type";
import type { SignupCredentials } from "./model/auth-credentials.type";

export async function signup(credentials: SignupCredentials): Promise<AuthResponse> {
  return authRequest("signup", credentials);
}
