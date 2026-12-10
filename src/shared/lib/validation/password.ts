import { z } from "zod";

import type {
  ForgotPasswordValidationMessages,
  ResetPasswordValidationMessages,
} from "./password.types";

export const createForgotPasswordSchema = (messages: ForgotPasswordValidationMessages) =>
  z.object({
    email: z.string().min(1, messages.emailRequired).email(messages.emailInvalid),
  });

export const createResetPasswordSchema = (messages: ResetPasswordValidationMessages) =>
  z
    .object({
      password: z.string().min(8, messages.passwordMinLength),
      confirmPassword: z.string().min(1, messages.confirmPasswordRequired),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: messages.passwordsDoNotMatch,
      path: ["confirmPassword"],
    });
