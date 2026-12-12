import { useState } from "react";

import { INITIAL_CV_PROJECT_FORM } from "./cv-projects.constants";

import { formatDateInput, getDateSeparator, getTodayDate, parseDate } from "./cv-projects.utils";

import type { CvProjectFormValues } from "./cv-projects.types";

interface UseCvProjectDialogProps {
  locale: string;
  initialValues: CvProjectFormValues;
  onSubmit: (values: CvProjectFormValues) => void;
  onClose: () => void;
}

export function useCvProjectDialog({
  locale,
  initialValues,
  onSubmit,
  onClose,
}: UseCvProjectDialogProps) {
  const [values, setValues] = useState<CvProjectFormValues>(() => initialValues);

  const separator = getDateSeparator(locale);
  const today = getTodayDate();

  const startDate = parseDate(values.startDate, separator);
  const endDate = values.endDate ? parseDate(values.endDate, separator) : null;

  const isStartDateInvalid = Boolean(values.startDate) && (startDate === null || startDate > today);

  const isEndDateBeforeStart = startDate !== null && endDate !== null && endDate < startDate;

  const isEndDateInvalid =
    Boolean(values.endDate) && (endDate === null || endDate > today || isEndDateBeforeStart);

  const isSubmitDisabled =
    !values.projectId ||
    !values.startDate ||
    startDate === null ||
    isStartDateInvalid ||
    isEndDateInvalid ||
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

  const resetForm = () => {
    setValues(INITIAL_CV_PROJECT_FORM);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleSubmit = () => {
    if (isSubmitDisabled || !startDate) return;

    onSubmit({
      ...values,
      startDate,
      endDate: endDate ?? "",
    });

    resetForm();
    onClose();
  };

  return {
    values,
    isStartDateInvalid,
    isEndDateInvalid,
    isEndDateBeforeStart,
    isSubmitDisabled,
    handleChange,
    handleDateChange,
    handleClose,
    handleSubmit,
  };
}
