import type { z } from "zod";
import { loginSchema } from "@/shared/lib/validation/login";

export type LoginFormValues = z.infer<typeof loginSchema>;
