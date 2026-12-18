import type { z } from "zod";

import { createEmployeeEditSchema } from "../validation/employee-edit.schema";

export type EmployeeEditFormValues = z.infer<ReturnType<typeof createEmployeeEditSchema>>;
