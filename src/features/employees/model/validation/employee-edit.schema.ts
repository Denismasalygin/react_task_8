import { createEmployeeCreateSchema } from "./employee-create.schema";
import type { EmployeeCreateValidationMessages } from "../types/EmployeeCreateValidationMessages.types";

export function createEmployeeEditSchema(messages: EmployeeCreateValidationMessages) {
  return createEmployeeCreateSchema(messages).omit({
    password: true,
  });
}
