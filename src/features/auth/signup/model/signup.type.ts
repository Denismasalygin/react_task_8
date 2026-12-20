import type { z } from "zod";
import { createSignupSchema } from "@/shared/lib/validation/signup";

export type SignupFormValues = z.infer<ReturnType<typeof createSignupSchema>>;
