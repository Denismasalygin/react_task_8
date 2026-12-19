"use client";

import { useState } from "react";

import { useTranslations } from "next-intl";

import type { EmployeeEditDialogProps, EmployeeEditFormData } from "./EmployeeEditDialog.type";

import { updateUser } from "@/features/employees/api/updateUser";

const INITIAL_FORM_DATA: EmployeeEditFormData = {
  email: "",
  first_name: "",
  last_name: "",
  role: "Employee",
  department_id: "",
  position_id: "",
};

export function useEmployeeEdit({ employee, onSaved }: EmployeeEditDialogProps) {
  const t = useTranslations("Employees");
  const [formData, setFormData] = useState<EmployeeEditFormData>(() => {
    if (!employee) return INITIAL_FORM_DATA;

    return {
      email: employee.email,
      first_name: employee.profile?.first_name ?? "",
      last_name: employee.profile?.last_name ?? "",
      role: employee.role === "Admin" ? "Admin" : "Employee",
      department_id: employee.department?.id ?? "",
      position_id: employee.position?.id ?? "",
    };
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof EmployeeEditFormData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;

    if (!employee) return;

    if (!formData.email.trim() || !formData.first_name.trim() || !formData.last_name.trim()) {
      setError(t("editRequiredFields"));
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await updateUser(employee.id, {
        email: formData.email.trim(),
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        role: formData.role,
        department_id: formData.department_id || null,
        position_id: formData.position_id || null,
      });

      onSaved();
    } catch {
      setError(t("editError"));
    } finally {
      setSaving(false);
    }
  };

  return { formData, saving, error, handleChange, handleSubmit };
}
