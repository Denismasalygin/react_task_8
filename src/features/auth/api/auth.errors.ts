export type AuthErrorCode = "USER_NOT_FOUND" | "INVALID_CREDENTIALS" | "EMAIL_ALREADY_USED";

export class AuthApiError extends Error {
  constructor(public code: AuthErrorCode) {
    super(code);
    this.name = "AuthApiError";
  }
}
