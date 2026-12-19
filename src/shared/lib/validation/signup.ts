import { z } from "zod";

export const signupSchema = z.object({
  email: z.string().min(1, "emailRequired").email("invalidEmail"),

  password: z.string().min(1, "passwordRequired").min(8, "shortPassword"),
});
