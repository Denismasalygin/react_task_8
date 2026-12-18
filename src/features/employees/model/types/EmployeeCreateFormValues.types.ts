import type { z } from "zod";
import { createEmployeeCreateSchema } from "../validation/employee-create.schema";

export type EmployeeCreateFormValues = z.infer<ReturnType<typeof createEmployeeCreateSchema>>;
