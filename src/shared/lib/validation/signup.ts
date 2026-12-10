import { z } from "zod";

import type { SignupValidationMessages } from "./signup.types";

export const createSignupSchema = (messages: SignupValidationMessages) =>
  z.object({
    email: z.string().min(1, messages.emailRequired).email(messages.emailInvalid),

    password: z.string().min(1, messages.passwordRequired).min(8, messages.passwordMinLength),
  });
