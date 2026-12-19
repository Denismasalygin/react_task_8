import type { AuthErrorCode } from "./auth.errors.type";

export class AuthApiError extends Error {
  constructor(public code: AuthErrorCode) {
    super(code);
    this.name = "AuthApiError";
  }
}
