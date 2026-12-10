export interface ForgotPasswordValidationMessages {
  emailRequired: string;
  emailInvalid: string;
}

export interface ResetPasswordValidationMessages {
  passwordMinLength: string;
  confirmPasswordRequired: string;
  passwordsDoNotMatch: string;
}
