import { EmployeeRelation } from "./EmployeeRelation.types";
import { EmployeeProfile } from "./EmployeeProfile.types";

export interface Employee {
  id: string;
  email: string;
  role: string;
  created_at: string;
  department: EmployeeRelation | null;
  position: EmployeeRelation | null;
  profile: EmployeeProfile | null;
}
