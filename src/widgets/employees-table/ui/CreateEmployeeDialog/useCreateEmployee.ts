"use client";

import { useState } from "react";

import { useTranslations } from "next-intl";

import { createUser } from "@/features/employees/api/createUser";

import type {
  CreateEmployeeDialogProps,
  CreateEmployeeFormData,
} from "./CreateEmployeeDialog.type";

const INITIAL_FORM_DATA: CreateEmployeeFormData = {
  email: "",
  password: "",
  first_name: "",
  last_name: "",
  department_id: "",
  position_id: "",
  role: "Employee",
};

export function useCreateEmployee({ onCreated }: CreateEmployeeDialogProps) {
  const t = useTranslations("Employees");
  const [formData, setFormData] = useState<CreateEmployeeFormData>(INITIAL_FORM_DATA);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof CreateEmployeeFormData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (saving) return;

    if (
      !formData.email.trim() ||
      !formData.password ||
      !formData.first_name.trim() ||
      !formData.last_name.trim()
    ) {
      setError(t("createRequiredFields"));
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await createUser({
        email: formData.email.trim(),
        password: formData.password,
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        role: formData.role,
        department_id: formData.department_id || null,
        position_id: formData.position_id || null,
      });

      onCreated();
    } catch {
      setError(t("createError"));
    } finally {
      setSaving(false);
    }
  };

  return { formData, saving, error, handleChange, handleSubmit };
}
