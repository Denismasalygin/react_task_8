import { AuthResponse } from "./auth-response.types";
import { authRequest } from "./auth-request";
import { SignupCredentials } from "./types/auth-credentials.types";

export async function signup(credentials: SignupCredentials): Promise<AuthResponse> {
  return authRequest("api/auth/signup", credentials);
}
