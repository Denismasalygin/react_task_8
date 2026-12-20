import { useState } from "react";
import { useTranslations } from "next-intl";
import { useSkillsForm } from "@/entities/skill/useSkillsForm";
import { addProfileSkill, updateProfileSkill } from "../api/skills.api";
import { useProfileSkillRemoval } from "./useProfileSkillRemoval";
import type { useSkillsSection } from "./useSkillsSection";

export function useProfileSkillActions(
  userId: string,
  isEditable: boolean,
  data: ReturnType<typeof useSkillsSection>,
) {
  const t = useTranslations("Skills");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setSubmitting] = useState(false);

  const enabled = isEditable && !data.isLoading && !isSubmitting;

  async function execute(save: () => Promise<void>) {
    if (!enabled) return false;

    setSubmitting(true);
    setError(null);

    try {
      await save();
      data.reload();
      return true;
    } catch (error) {
      setError(error instanceof Error ? error.message : t("saveError"));
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  const removal = useProfileSkillRemoval(userId, enabled, execute);

  const form = useSkillsForm({
    groups: data.groups,
    isRemoving: removal.isRemoving,
    isLoading: data.isLoading,
    isSubmitting,
    isEditable,
    setError,
  });

  async function onConfirm() {
    const { selectedMastery: mastery, selectedSkillId, editingSkill, modalMode } = form;

    if (!form.canConfirm || !mastery) return;

    const item = data.catalog.find((skill) => skill.name === selectedSkillId);

    if (modalMode === "add" && !item) return;

    const saved = await execute(async () => {
      if (modalMode === "add" && item) {
        await addProfileSkill(userId, {
          skillId: item.id,
          mastery,
        });
      } else if (editingSkill) {
        await updateProfileSkill(userId, editingSkill.id, { mastery });
      }
    });

    if (saved) form.handlers.resetAfterSave();
  }

  return { form, removal, onConfirm, isSubmitting, error };
}
