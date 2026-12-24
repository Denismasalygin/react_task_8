import { useState } from "react";

import { createProject, updateProject } from "../api/projects.api";

import type { UseProjectSubmitOptions } from "./useProjectSubmit.type";
import type { ProjectFormValues } from "./projects.type";

export function useProjectSubmit({
  dialogMode,
  selectedProject,
  loadProjects,
  closeAfterSubmit,
  setError,
}: UseProjectSubmitOptions) {
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmitProject = async (values: ProjectFormValues) => {
    if (isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const data = {
        name: values.name.trim(),
        skillIds: values.skillIds,
        domain: values.domain.trim(),
        start_date: values.start_date,
        end_date: values.end_date || null,
        description: values.description.trim(),
      };

      if (dialogMode === "create") {
        await createProject(data);
      } else if (selectedProject) {
        await updateProject(selectedProject.id, data);
      }

      await loadProjects();
      closeAfterSubmit();
    } catch (error) {
      console.error("Failed to save project:", error);
      setError("saveError");
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  return {
    isSaving,
    handleSubmitProject,
  };
}
