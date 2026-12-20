"use client";

import { useMemo } from "react";
import type { EmployeeTableRowsProps } from "../../model/EmployeeTableRowsProps.types";
import EmployeeTableRow from "./EmployeeTableRow";

export default function EmployeeTableRows({
  employees,
  currentUserId,
  isAdmin,
  onOpenMenu,
  onViewEmployee,
}: EmployeeTableRowsProps) {
  const employeeRows = useMemo(
    () =>
      employees.map((employee) => {
        const canManage = isAdmin || employee.id === currentUserId;

        return (
          <EmployeeTableRow
            key={employee.id}
            employee={employee}
            canManage={canManage}
            onOpenMenu={onOpenMenu}
            onViewEmployee={onViewEmployee}
          />
        );
      }),
    [employees, currentUserId, isAdmin, onOpenMenu, onViewEmployee],
  );

  return <>{employeeRows}</>;
}
