import type { z } from "zod";
import { signupSchema } from "@/shared/lib/validation/signup";

export type SignupFormValues = z.infer<typeof signupSchema>;
