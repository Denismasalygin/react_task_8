"use client";

import type { EmployeeTableRowsProps } from "../../model/EmployeeTableRowsProps.types";
import EmployeeTableRow from "./EmployeeTableRow";

export default function EmployeeTableRows({
  employees,
  currentUserId,
  isAdmin,
  onOpenMenu,
  onViewEmployee,
}: EmployeeTableRowsProps) {
  const employeeRows = employees.map((employee) => {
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
  });

  return <>{employeeRows}</>;
}
