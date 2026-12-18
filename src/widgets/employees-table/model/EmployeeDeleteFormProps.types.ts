import type { Employee } from "@/features/employees/model/types/employee.types";

export interface EmployeeDeleteFormProps {
  employee: Employee;
  onClose: () => void;
  onDeleted: () => void;
}
