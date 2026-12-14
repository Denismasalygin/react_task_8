"use client";

import type { EmployeeTableRowsProps } from "../../model/EmployeeTableRowsProps.types";
import EmployeeTableRow from "./EmployeeTableRow";

export default function EmployeeTableRows({
  employees,
  isAdmin,
  onOpenMenu,
  onViewEmployee,
}: EmployeeTableRowsProps) {
  const employeeRows = employees.map((employee) => (
    <EmployeeTableRow
      key={employee.id}
      employee={employee}
      canManage={isAdmin}
      onOpenMenu={onOpenMenu}
      onViewEmployee={onViewEmployee}
    />
  ));

  return <>{employeeRows}</>;
}
