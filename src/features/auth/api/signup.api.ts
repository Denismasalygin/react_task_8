import { AuthResponse } from "./auth-response.types";
import { authRequest } from "./auth-request";
import { SignupCredentials } from "./auth.types";

export async function signup(credentials: SignupCredentials): Promise<AuthResponse> {
  return authRequest("signup", credentials);
}
