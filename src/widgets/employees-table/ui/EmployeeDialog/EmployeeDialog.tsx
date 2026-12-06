"use client";

import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import type { EmployeeDialogProps } from "../../model/EmployeeDialogProps.types";
import { useEmployeeDialogLabels } from "../../hooks/useEmployeeDialogLabels";

export default function EmployeeDialog({ dialog, onClose }: EmployeeDialogProps) {
  const { title, closeLabel } = useEmployeeDialogLabels(dialog?.action);

  return (
    <Dialog open={Boolean(dialog)} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>

      <DialogContent>
        {dialog?.employee?.profile?.full_name || dialog?.employee?.email}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>{closeLabel}</Button>
      </DialogActions>
    </Dialog>
  );
}
