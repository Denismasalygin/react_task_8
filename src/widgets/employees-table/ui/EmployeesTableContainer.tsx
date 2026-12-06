"use client";

import { useState } from "react";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { useTranslations } from "next-intl";
import EmployeesTable from "./EmployeesTable";
import { ActiveDialog } from "../model/ActiveDialog.types";
import { EmployeeAction } from "../model/employee-action.enum";

export default function EmployeesTableContainer() {
  const t = useTranslations("Employees");

  const [dialog, setDialog] = useState<ActiveDialog | null>(null);

  const handleClose = () => setDialog(null);

  const getDialogTitle = () => {
    if (!dialog) return "";

    if (dialog.action === EmployeeAction.Add) return t("addEmployee");
    if (dialog.action === EmployeeAction.Edit) return t("edit");
    if (dialog.action === EmployeeAction.Delete) return t("delete");

    return t("viewDetails");
  };

  return (
    <>
      <EmployeesTable
        onAddEmployee={() => setDialog({ action: EmployeeAction.Add, employee: null })}
        onEditEmployee={(employee) => setDialog({ action: EmployeeAction.Edit, employee })}
        onDeleteEmployee={(employee) => setDialog({ action: EmployeeAction.Delete, employee })}
        onViewEmployee={(employee) => setDialog({ action: EmployeeAction.View, employee })}
      />

      <Dialog open={Boolean(dialog)} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>{getDialogTitle()}</DialogTitle>

        <DialogContent>
          {dialog?.employee && <>{dialog.employee.profile?.full_name || dialog.employee.email}</>}
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>{t("close")}</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
