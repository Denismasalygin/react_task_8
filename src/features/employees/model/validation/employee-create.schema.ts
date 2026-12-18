import { z } from "zod";
import { EmployeeRole } from "../employee-role.enum";
import type { EmployeeCreateValidationMessages } from "../types/EmployeeCreateValidationMessages.types";

export function createEmployeeCreateSchema(messages: EmployeeCreateValidationMessages) {
  return z.object({
    email: z.string().trim().min(1, messages.emailRequired).email(messages.emailInvalid),

    password: z.string().min(8, messages.passwordMinLength),

    first_name: z.string().trim().min(1, messages.firstNameRequired),

    last_name: z.string().trim().min(1, messages.lastNameRequired),

    department_id: z.string(),
    position_id: z.string(),
    role: z.nativeEnum(EmployeeRole),
  });
}
