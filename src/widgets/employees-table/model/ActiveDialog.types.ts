import type { Employee } from "@/features/employees/model/types/employee.types";
import { EmployeeAction } from "@/widgets/employees-table/model/employee-action.enum";

export interface ActiveDialog {
  action: EmployeeAction;
  employee: Employee | null;
}
