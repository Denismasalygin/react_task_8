import type { Cv } from "../../cvs-section/api/cvs.api.type";

import { addCvSkill, updateCvSkill } from "../api/cv-skills.api";

import type { CvSkillsSaveOptions } from "./cv-skills.type";

import { mapCvSkills } from "./cv-skills.utils";

export function useCvSkillsSave({
  cvId,
  data,
  form,
  submission,
  setGroups,
  callbacks,
}: CvSkillsSaveOptions) {
  const handleConfirm = async () => {
    if (!form.selectedMastery || submission.isSubmitting) return;

    try {
      submission.setIsSubmitting(true);
      callbacks.setError(null);

      let updatedCv: Cv;

      if (form.modalMode === "add") {
        const catalogSkill = data.skillCatalog.find((skill) => skill.name === form.selectedSkillId);

        if (!catalogSkill) {
          throw new Error("Selected skill not found");
        }

        updatedCv = await addCvSkill(cvId, {
          skillId: catalogSkill.id,
          mastery: form.selectedMastery,
        });
      } else if (form.modalMode === "update" && form.editingSkillId) {
        updatedCv = await updateCvSkill(cvId, form.editingSkillId, {
          mastery: form.selectedMastery,
        });
      } else {
        return;
      }

      setGroups(mapCvSkills(updatedCv, data.categories));
      callbacks.onSuccess();
    } catch (error) {
      callbacks.setError(error instanceof Error ? error.message : "Failed to save CV skill");
    } finally {
      submission.setIsSubmitting(false);
    }
  };

  return { handleConfirm };
}
