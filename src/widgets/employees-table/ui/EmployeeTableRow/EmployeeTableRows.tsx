"use client";

import type { EmployeeTableRowsProps } from "../../model/EmployeeTableRowsProps.type";
import EmployeeTableRow from "./EmployeeTableRow";

export default function EmployeeTableRows({
  employees,
  isAdmin,
  currentUserId,
  onOpenMenu,
  onViewEmployee,
}: EmployeeTableRowsProps) {
  const employeeRows = employees.map((employee) => (
    <EmployeeTableRow
      key={employee.id}
      employee={employee}
      canManage={isAdmin || employee.id === currentUserId}
      onOpenMenu={onOpenMenu}
      onViewEmployee={onViewEmployee}
    />
  ));

  return <>{employeeRows}</>;
}
