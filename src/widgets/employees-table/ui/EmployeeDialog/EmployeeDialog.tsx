"use client";

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import { EmployeeAction } from "../../model/employee-action.enum";
import type { EmployeeDialogProps } from "../../model/EmployeeDialogProps.types";
import { useEmployeeDialogLabels } from "../../hooks/useEmployeeDialogLabels";
import EmployeeCreateForm from "../EmployeeCreateForm/EmployeeCreateForm";
import EmployeeEditForm from "../EmployeeEditForm/EmployeeEditForm";
import styles from "./EmployeeDialog.module.scss";

export default function EmployeeDialog({
  dialog,
  onClose,
  onCreated,
  onUpdated,
}: EmployeeDialogProps) {
  const { title, closeLabel } = useEmployeeDialogLabels(dialog?.action);

  const isAddDialog = dialog?.action === EmployeeAction.Add;
  const isEditDialog = dialog?.action === EmployeeAction.Edit;

  const employee = dialog?.employee ?? null;

  const employeeDescription = employee?.profile?.full_name || employee?.email;

  return (
    <Dialog
      open={Boolean(dialog)}
      onClose={onClose}
      fullWidth
      maxWidth={isAddDialog || isEditDialog ? "md" : "sm"}
      slotProps={{
        paper: {
          className: styles.dialogPaper,
        },
      }}
    >
      <section className={styles.dialogWrapper}>
        <DialogTitle>{title}</DialogTitle>

        {isAddDialog && <EmployeeCreateForm onClose={onClose} onCreated={onCreated} />}

        {isEditDialog && employee && (
          <EmployeeEditForm
            key={employee.id}
            employee={employee}
            onClose={onClose}
            onUpdated={onUpdated}
          />
        )}

        {!isAddDialog && !isEditDialog && (
          <>
            <DialogContent>{employeeDescription}</DialogContent>

            <DialogActions>
              <Button onClick={onClose}>{closeLabel}</Button>
            </DialogActions>
          </>
        )}
      </section>
    </Dialog>
  );
}
