import { z } from "zod";

import type { LoginValidationMessages } from "./login.types";

export const createLoginSchema = (messages: LoginValidationMessages) =>
  z.object({
    email: z.string().min(1, messages.emailRequired).email(messages.emailInvalid),

    password: z.string().min(1, messages.passwordRequired),
  });
