import { authRequest } from "./auth-request";

export async function logout(): Promise<void> {
  await authRequest("logout");
}
