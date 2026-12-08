export interface AuthCredentials {
  email: string;
  password: string;
}

export interface ForgotPasswordResponse {
  message: string;
  resetUrl?: string;
}

export interface ResetPasswordCredentials {
  token: string;
  newPassword: string;
}

export type LoginCredentials = AuthCredentials;
export type SignupCredentials = AuthCredentials;
