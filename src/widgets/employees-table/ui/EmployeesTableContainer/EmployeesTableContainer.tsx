"use client";

import { useState } from "react";
import EmployeesTable from "../EmployeesTable/EmployeesTable";
import { ActiveDialog } from "../../model/ActiveDialog.types";
import { EmployeeAction } from "../../model/employee-action.enum";
import EmployeeDialog from "../EmployeeDialog/EmployeeDialog";
import type { Employee } from "@/features/employees/model/types/employee.types";

export default function EmployeesTableContainer() {
  const [dialog, setDialog] = useState<ActiveDialog | null>(null);

  const handleAddEmployee = () => {
    setDialog({
      action: EmployeeAction.Add,
      employee: null,
    });
  };

  const handleEditEmployee = (employee: Employee) => {
    setDialog({
      action: EmployeeAction.Edit,
      employee,
    });
  };

  const handleDeleteEmployee = (employee: Employee) => {
    setDialog({
      action: EmployeeAction.Delete,
      employee,
    });
  };

  const handleViewEmployee = (employee: Employee) => {
    setDialog({
      action: EmployeeAction.View,
      employee,
    });
  };

  const handleClose = () => {
    setDialog(null);
  };

  return (
    <>
      <EmployeesTable
        onAddEmployee={handleAddEmployee}
        onEditEmployee={handleEditEmployee}
        onDeleteEmployee={handleDeleteEmployee}
        onViewEmployee={handleViewEmployee}
      />

      <EmployeeDialog dialog={dialog} onClose={handleClose} />
    </>
  );
}
