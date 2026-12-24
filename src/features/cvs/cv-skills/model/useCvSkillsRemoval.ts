import { useState } from "react";

import { deleteCvSkill } from "../api/cv-skills.api";

import type { CvSkillsRemovalOptions, CvSkillsRemovalResult } from "./cv-skills.type";

import { mapCvSkills } from "./cv-skills.utils";

export function useCvSkillsRemoval({
  cvId,
  categories,
  setGroups,
  submission,
  setError,
}: CvSkillsRemovalOptions): CvSkillsRemovalResult {
  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const handleStartRemoving = () => {
    setIsRemoving(true);
    setSelectedForRemoval([]);
  };

  const handleCancelRemoving = () => {
    setIsRemoving(false);
    setSelectedForRemoval([]);
  };

  const handleToggleRemoval = (skillId: string) => {
    setSelectedForRemoval((previous) =>
      previous.includes(skillId) ? previous.filter((id) => id !== skillId) : [...previous, skillId],
    );
  };

  const handleDelete = async () => {
    if (selectedForRemoval.length === 0 || submission.isSubmitting) return;

    try {
      submission.setIsSubmitting(true);
      setError(null);

      for (const skillId of selectedForRemoval) {
        const updatedCv = await deleteCvSkill(cvId, skillId);
        setGroups(mapCvSkills(updatedCv, categories));
        setSelectedForRemoval((ids) => ids.filter((id) => id !== skillId));
      }
      setSelectedForRemoval([]);
      setIsRemoving(false);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete CV skills");
    } finally {
      submission.setIsSubmitting(false);
    }
  };

  return {
    isRemoving,
    selectedForRemoval,
    handleStartRemoving,
    handleCancelRemoving,
    handleToggleRemoval,
    handleDelete,
  };
}
