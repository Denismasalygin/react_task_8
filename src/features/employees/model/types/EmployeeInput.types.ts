import { EmployeeRole } from "../employee-role.enum";

export interface EmployeeInput {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  department_id: string | null;
  position_id: string | null;
  role: EmployeeRole;
}
