import type { MouseEvent } from "react";

import type { Employee } from "@/features/employees/model/types/employee.types";

export interface EmployeeTableRowsProps {
  employees: Employee[];
  currentUserId?: string;
  isAdmin: boolean;
  onOpenMenu: (event: MouseEvent<HTMLElement>, employee: Employee) => void;
  onViewEmployee: (employee: Employee) => void;
}
