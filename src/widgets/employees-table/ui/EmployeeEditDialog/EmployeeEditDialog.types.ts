import type { User } from "@/entities/user/model/user.types";

export interface EmployeeEditDialogProps {
  open: boolean;
  employee: User | null;
  onClose: () => void;
  onSaved: () => void;
}

export interface EmployeeEditFormData {
  email: string;
  first_name: string;
  last_name: string;
  role: "Employee" | "Admin";
  department_id: string;
  position_id: string;
}
