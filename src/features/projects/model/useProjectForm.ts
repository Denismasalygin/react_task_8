import { useState } from "react";

import type { ProjectDialogProps, ProjectFormValues } from "./projects.type";

const INITIAL_VALUES: ProjectFormValues = {
  name: "",
  skillIds: [],
  domain: "",
  start_date: "",
  end_date: "",
  description: "",
};

export function useProjectForm({
  mode,
  project,
  onSubmit,
}: Pick<ProjectDialogProps, "mode" | "project" | "onSubmit">) {
  const [failed, setFailed] = useState(false);
  const [values, setValues] = useState<ProjectFormValues>(() => {
    if (mode === "update" && project) {
      return {
        name: project.name,
        skillIds: project.environment.map((skill) => skill.id),
        domain: project.domain,
        start_date: project.start_date.slice(0, 10),
        end_date: project.end_date?.slice(0, 10) ?? "",
        description: project.description,
      };
    }

    return INITIAL_VALUES;
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = <K extends keyof ProjectFormValues>(
    field: K,
    value: ProjectFormValues[K],
  ) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const isEndDateValid =
    !values.end_date || !values.start_date || values.end_date >= values.start_date;

  const isValid =
    Boolean(values.name.trim()) &&
    Boolean(values.domain.trim()) &&
    Boolean(values.start_date) &&
    Boolean(values.description.trim()) &&
    isEndDateValid;

  const handleSubmit = async () => {
    if (!isValid || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setFailed(false);
      await onSubmit(values);
    } catch {
      setFailed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { values, isSubmitting, handleChange, isEndDateValid, isValid, handleSubmit, failed };
}
