import type { EmployeeInput } from "./EmployeeInput.types";

export type EmployeeUpdateInput = Omit<EmployeeInput, "password">;
