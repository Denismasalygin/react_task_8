"use client";

import { useMemo, useState } from "react";
import { Alert, DialogContent, Stack } from "@mui/material";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createEmployee } from "@/features/employees/api/createEmployee";
import { EmployeeRole } from "@/features/employees/model/employee-role.enum";
import { createEmployeeCreateSchema } from "@/features/employees/model/validation/employee-create.schema";
import type { EmployeeInput } from "@/features/employees/model/types/EmployeeInput.types";
import type { EmployeeCreateFormValues } from "@/features/employees/model/types/EmployeeCreateFormValues.types";
import type { EmployeeCreateFormProps } from "../../model/EmployeeCreateFormProps.types";
import { getEmployeeFormFields } from "../EmployeeForm/config/getEmployeeFormFields";
import EmployeeFormField from "../EmployeeForm/ui/EmployeeFormField";
import FormActions from "../form-actions/ui/FormActions";
import useEmployeeFormOptions from "../../hooks/useEmployeeFormOptions";
import useEmployeeFormTranslations from "../../hooks/useEmployeeFormTranslations";
import styles from "./EmployeeCreateForm.module.scss";

export default function EmployeeCreateForm({ onClose, onCreated }: EmployeeCreateFormProps) {
  const { t, labels, validationMessages } = useEmployeeFormTranslations();

  const { departments, positions, isLoadingOptions, hasOptionsError } = useEmployeeFormOptions();

  const [serverError, setServerError] = useState("");

  const employeeCreateSchema = useMemo(
    () => createEmployeeCreateSchema(validationMessages),
    [validationMessages],
  );

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeCreateFormValues>({
    resolver: zodResolver(employeeCreateSchema),
    defaultValues: {
      email: "",
      password: "",
      first_name: "",
      last_name: "",
      department_id: "",
      position_id: "",
      role: EmployeeRole.Employee,
    },
  });

  const fields = useMemo(
    () =>
      getEmployeeFormFields({
        labels,
        departments,
        positions,
        isLoadingOptions,
        includePassword: true,
      }),
    [labels, departments, positions, isLoadingOptions],
  );

  const handleCreate = async (values: EmployeeCreateFormValues) => {
    setServerError("");

    const employeeData: EmployeeInput = {
      email: values.email,
      password: values.password,
      first_name: values.first_name,
      last_name: values.last_name,
      department_id: values.department_id || null,
      position_id: values.position_id || null,
      role: values.role,
    };

    try {
      await createEmployee(employeeData);
    } catch (error) {
      setServerError(error instanceof Error ? error.message : t("createError"));
      return;
    }

    onCreated();
  };

  return (
    <Stack
      component="form"
      className={styles.form}
      onSubmit={handleSubmit(handleCreate)}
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
        submitLabel={t("create")}
        submittingLabel={t("creating")}
      />
    </Stack>
  );
}
