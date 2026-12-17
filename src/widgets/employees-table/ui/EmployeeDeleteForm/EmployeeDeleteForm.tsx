"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Alert, DialogContent, Stack, Typography } from "@mui/material";
import { useTranslations } from "next-intl";
import { deleteEmployee } from "@/features/employees/api/deleteEmployee";
import type { EmployeeDeleteFormProps } from "../../model/EmployeeDeleteFormProps.types";
import FormActions from "../form-actions/ui/FormActions";

export default function EmployeeDeleteForm({
  employee,
  onClose,
  onDeleted,
}: EmployeeDeleteFormProps) {
  const t = useTranslations("Employees.deleteForm");

  const [serverError, setServerError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  const employeeName = employee.profile?.full_name || employee.email;

  const handleDelete = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isDeleting) return;

    setIsDeleting(true);
    setServerError("");

    try {
      await deleteEmployee(employee.id);
      onDeleted();
    } catch (error) {
      setServerError(error instanceof Error ? error.message : t("deleteError"));
      setIsDeleting(false);
    }
  };

  return (
    <Stack component="form" onSubmit={handleDelete} noValidate>
      <DialogContent>
        <Stack>
          <Typography>{t("confirmation", { name: employeeName })}</Typography>

          {serverError && <Alert severity="error">{serverError}</Alert>}
        </Stack>
      </DialogContent>

      <FormActions
        onCancel={onClose}
        isSubmitting={isDeleting}
        cancelLabel={t("cancel")}
        submitLabel={t("delete")}
        submittingLabel={t("deleting")}
      />
    </Stack>
  );
}
