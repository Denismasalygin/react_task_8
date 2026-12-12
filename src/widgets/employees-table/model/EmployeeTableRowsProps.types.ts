import type { MouseEvent } from "react";
import type { User } from "@/entities/user/model/user.types";

export interface EmployeeTableRowsProps {
  employees: User[];
  currentUserId?: string;
  isAdmin: boolean;
  onOpenMenu: (event: MouseEvent<HTMLElement>, employee: User) => void;
  onViewEmployee: (employee: User) => void;
}
