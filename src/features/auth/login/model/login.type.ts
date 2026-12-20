import type { z } from "zod";
import { createLoginSchema } from "@/shared/lib/validation/login";

export type LoginFormValues = z.infer<ReturnType<typeof createLoginSchema>>;
