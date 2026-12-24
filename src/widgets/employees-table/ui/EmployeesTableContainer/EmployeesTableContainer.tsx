"use client";

import { useState } from "react";
import { useRouter } from "@/i18n/navigation";
import { getUserProfilePath } from "@/shared/constants/app-routes";
import EmployeesTable from "../EmployeesTable/EmployeesTable";
import EmployeeDialog from "../EmployeeDialog/EmployeeDialog";
import type { ActiveDialog } from "../../model/ActiveDialog.types";
import { EmployeeAction } from "../../model/employee-action.enum";
import type { Employee } from "@/features/employees/model/types/employee.types";

export default function EmployeesTableContainer() {
  const router = useRouter();
  const [dialog, setDialog] = useState<ActiveDialog | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const createDialogHandler = (action: EmployeeAction) => (employee?: Employee) => {
    setDialog({
      action,
      employee: employee ?? null,
    });
  };

  const handleAddEmployee = createDialogHandler(EmployeeAction.Add);
  const handleEditEmployee = createDialogHandler(EmployeeAction.Edit);
  const handleDeleteEmployee = createDialogHandler(EmployeeAction.Delete);
  const handleViewEmployee = (employee: Employee) => {
    router.push(getUserProfilePath(employee.id));
  };

  const handleClose = () => {
    setDialog(null);
  };

  const handleEmployeeChanged = () => {
    setDialog(null);
    setRefreshKey((currentKey) => currentKey + 1);
  };

  return (
    <>
      <EmployeesTable
        refreshKey={refreshKey}
        onAddEmployee={handleAddEmployee}
        onEditEmployee={handleEditEmployee}
        onDeleteEmployee={handleDeleteEmployee}
        onViewEmployee={handleViewEmployee}
      />

      <EmployeeDialog
        dialog={dialog}
        onClose={handleClose}
        onCreated={handleEmployeeChanged}
        onUpdated={handleEmployeeChanged}
        onDeleted={handleEmployeeChanged}
      />
    </>
  );
}
