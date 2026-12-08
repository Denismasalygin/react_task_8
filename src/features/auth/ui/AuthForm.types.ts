import type { FormEventHandler, ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

export type AuthFormProps = {
  onSubmit: FormEventHandler<HTMLFormElement>;

  fields: {
    email: {
      register: UseFormRegisterReturn<"email">;
      label: string;
      error?: string;
    };
    password: {
      register: UseFormRegisterReturn<"password">;
      label: string;
      error?: string;
    };
  };

  texts: {
    submit: string;
    submitting: string;
    showPassword: string;
    hidePassword: string;
  };

  serverError: string;
  isSubmitting: boolean;
  passwordAutoComplete: "current-password" | "new-password";
  children?: ReactNode;
};
