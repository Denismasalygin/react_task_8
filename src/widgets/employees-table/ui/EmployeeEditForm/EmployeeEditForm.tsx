"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Alert, DialogContent, Stack } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateEmployee } from "@/features/employees/api/updateEmployee";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { createEmployeeEditSchema } from "@/features/employees/model/validation/employee-edit.schema";
import type { EmployeeUpdateInput } from "@/features/employees/model/types/EmployeeUpdateInput.types";
import type { EmployeeEditFormValues } from "@/features/employees/model/types/EmployeeEditFormValues.types";
import type { EmployeeEditFormProps } from "../../model/EmployeeEditFormProps.types";
import { getEmployeeFormFields } from "../EmployeeForm/config/getEmployeeFormFields";
import EmployeeFormField from "../EmployeeForm/ui/EmployeeFormField";
import FormActions from "../form-actions/ui/FormActions";
import useEmployeeFormOptions from "../../hooks/useEmployeeFormOptions";
import useEmployeeFormTranslations from "../../hooks/useEmployeeFormTranslations";
import styles from "../EmployeeCreateForm/EmployeeCreateForm.module.scss";

export default function EmployeeEditForm({ employee, onClose, onUpdated }: EmployeeEditFormProps) {
  const { t, labels, validationMessages } = useEmployeeFormTranslations();

  const editT = useTranslations("Employees.editForm");

  const { departments, positions, isLoadingOptions, hasOptionsError } = useEmployeeFormOptions();

  const [serverError, setServerError] = useState("");

  const employeeEditSchema = useMemo(
    () => createEmployeeEditSchema(validationMessages),
    [validationMessages],
  );

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeEditFormValues>({
    resolver: zodResolver(employeeEditSchema),
    defaultValues: {
      email: employee.email,
      first_name: employee.profile?.first_name ?? "",
      last_name: employee.profile?.last_name ?? "",
      department_id: employee.department?.id ?? "",
      position_id: employee.position?.id ?? "",
      role: employee.role === EmployeeRole.Admin ? EmployeeRole.Admin : EmployeeRole.Employee,
    },
  });

  const fields = useMemo(
    () =>
      getEmployeeFormFields({
        labels,
        departments,
        positions,
        isLoadingOptions,
        includePassword: false,
      }),
    [labels, departments, positions, isLoadingOptions],
  );

  const handleUpdate = async (values: EmployeeEditFormValues) => {
    setServerError("");

    const employeeData: EmployeeUpdateInput = {
      email: values.email,
      first_name: values.first_name,
      last_name: values.last_name,
      department_id: values.department_id || null,
      position_id: values.position_id || null,
      role: values.role,
    };

    try {
      await updateEmployee(employee.id, employeeData);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : editT("updateError"));
      return;
    }

    onUpdated();
  };

  return (
    <Stack
      component="form"
      className={styles.form}
      onSubmit={handleSubmit(handleUpdate)}
      noValidate
    >
      <DialogContent>
        {hasOptionsError && <Alert severity="warning">{t("optionsLoadError")}</Alert>}

        {serverError && <Alert severity="error">{serverError}</Alert>}

        <div className={styles.fieldsGrid}>
          {fields.map((field) => (
            <EmployeeFormField
              key={field.name}
              config={field}
              register={register}
              control={control}
              errors={errors}
            />
          ))}
        </div>
      </DialogContent>

      <FormActions
        onCancel={onClose}
        isSubmitting={isSubmitting}
        cancelLabel={t("cancel")}
        submitLabel={editT("update")}
        submittingLabel={editT("updating")}
      />
    </Stack>
  );
}
