import type { UseCvProjectDialogProps } from "./useCvProjectDialog.type";
import { useState } from "react";

import { formatDateInput, getDateSeparator, getTodayDate, parseDate } from "./cv-projects.utils";

import type { CvProjectFormValues } from "./cv-projects.type";

export function useCvProjectDialog({ initialValues, onSubmit, onClose }: UseCvProjectDialogProps) {
  const [values, setValues] = useState<CvProjectFormValues>(() => initialValues);

  const separator = getDateSeparator();
  const today = getTodayDate();

  const startDate = parseDate(values.startDate, separator);
  const endDate = values.endDate ? parseDate(values.endDate, separator) : null;

  const validation = {
    isStartDateInvalid: Boolean(values.startDate) && (startDate === null || startDate > today),
    isEndDateBeforeStart: startDate !== null && endDate !== null && endDate < startDate,
    isEndDateInvalid:
      Boolean(values.endDate) &&
      (endDate === null || endDate > today || (startDate !== null && endDate < startDate)),
  };

  const isSubmitDisabled =
    !values.projectId ||
    !values.startDate ||
    startDate === null ||
    validation.isStartDateInvalid ||
    validation.isEndDateInvalid ||
    !values.responsibilities.trim();

  const handleChange = (field: keyof CvProjectFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleDateChange = (field: "startDate" | "endDate", value: string) => {
    handleChange(field, formatDateInput(value, separator));
  };

  const [isSaving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const handleClose = () => {
    if (!isSaving) onClose();
  };
  const handleSubmit = async () => {
    if (isSubmitDisabled || !startDate || isSaving) return;
    setSaving(true);
    setSaveError("");
    try {
      await onSubmit({ ...values, startDate, endDate: endDate ?? "" });
      onClose();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Failed to save project");
    } finally {
      setSaving(false);
    }
  };
  return {
    form: {
      values,
      isSubmitDisabled: isSaving || isSubmitDisabled,
      saveError,
      isSaving,
    },
    validation,
    handlers: {
      handleChange,
      handleDateChange,
      handleClose,
      handleSubmit,
    },
  };
}
