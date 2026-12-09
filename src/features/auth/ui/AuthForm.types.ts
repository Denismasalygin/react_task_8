import type { UseFormRegisterReturn } from "react-hook-form";
import type { FormEventHandler, ReactNode } from "react";

export type AuthFormProps = {
  onSubmit: FormEventHandler<HTMLFormElement>;
  emailRegister: UseFormRegisterReturn<"email">;
  passwordRegister: UseFormRegisterReturn<"password">;
  emailError?: string;
  passwordError?: string;
  serverError: string;
  isSubmitting: boolean;
  emailLabel: string;
  passwordLabel: string;
  submitLabel: string;
  submittingLabel: string;
  showPasswordLabel: string;
  hidePasswordLabel: string;
  passwordAutoComplete: string;
  children?: ReactNode;
};
