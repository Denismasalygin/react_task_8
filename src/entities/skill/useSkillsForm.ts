import { useMemo, useState } from "react";

import type { ProfileSkill, SkillMastery } from "@/entities/skill/skills.type";

import type { SkillsFormOptions, SkillsFormResult } from "./skills.type";

export function useSkillsForm({
  groups,
  isEditable = true,
  isRemoving,
  isLoading,
  isSubmitting,
  setError,
}: SkillsFormOptions): SkillsFormResult {
  const [modalMode, setModalMode] = useState<"add" | "update" | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [selectedMastery, setSelectedMastery] = useState<SkillMastery | "">("");
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  const allSkills = useMemo(() => groups.flatMap((group) => group.skills), [groups]);

  const editingSkill = allSkills.find((skill) => skill.id === editingSkillId);

  const handleAdd = () => {
    if (!isEditable || isSubmitting || isLoading) return;
    setSelectedSkillId("");
    setSelectedMastery("");
    setEditingSkillId(null);
    setModalMode("add");
    setError(null);
  };

  const handleEdit = (skill: ProfileSkill) => {
    if (!isEditable || isSubmitting || isLoading || isRemoving) return;

    setEditingSkillId(skill.id);
    setSelectedSkillId(skill.name);
    setSelectedMastery(skill.mastery);
    setModalMode("update");
    setError(null);
  };

  const handleClose = () => {
    if (isSubmitting) return;

    setModalMode(null);
    setEditingSkillId(null);
    setError(null);
  };

  const resetAfterSave = () => {
    setModalMode(null);
    setEditingSkillId(null);
    setSelectedSkillId("");
    setSelectedMastery("");
  };

  const isUpdateChanged =
    modalMode === "update" &&
    editingSkill !== undefined &&
    selectedMastery !== editingSkill.mastery;

  const canConfirm =
    !isLoading &&
    !isSubmitting &&
    (modalMode === "add" ? Boolean(selectedSkillId && selectedMastery) : Boolean(isUpdateChanged));

  return {
    modalMode,
    selectedSkillId,
    selectedMastery,
    editingSkill,
    canConfirm,
    handlers: {
      setSelectedSkillId,
      setSelectedMastery,
      handleAdd,
      handleEdit,
      handleClose,
      resetAfterSave,
    },
  };
}
