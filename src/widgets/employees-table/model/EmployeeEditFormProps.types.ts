import type { Employee } from "@/features/employees/model/types/employee.types";

export interface EmployeeEditFormProps {
  employee: Employee;
  onClose: () => void;
  onUpdated: () => void;
}
