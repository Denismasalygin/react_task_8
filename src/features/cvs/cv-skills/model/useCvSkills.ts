import { useState } from "react";

import { SKILL_CATALOG_MOCK } from "@/features/skills/model/skills.mock";

import type {
  ProfileSkill,
  SkillGroup,
  SkillMastery,
  ModalMode,
} from "@/features/skills/model/skills.types";

import { getInitialCvSkillsMock } from "./cv-skills.mock";

export function useCvSkills() {
  const [groups, setGroups] = useState<SkillGroup[]>(getInitialCvSkillsMock);

  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [selectedMastery, setSelectedMastery] = useState<SkillMastery | "">("");
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const allSkills = groups.flatMap((group) => group.skills);

  const availableSkills = SKILL_CATALOG_MOCK.filter(
    (catalogSkill) => !allSkills.some((skill) => skill.name === catalogSkill.name),
  );

  const editingSkill = allSkills.find((skill) => skill.id === editingSkillId);

  const handleAdd = () => {
    setSelectedSkillId("");
    setSelectedMastery("");
    setEditingSkillId(null);
    setModalMode("add");
  };

  const handleEdit = (skill: ProfileSkill) => {
    if (isRemoving) return;

    setEditingSkillId(skill.id);
    setSelectedSkillId(skill.name);
    setSelectedMastery(skill.mastery);
    setModalMode("update");
  };

  const handleClose = () => {
    setModalMode(null);
    setEditingSkillId(null);
  };

  const handleConfirm = () => {
    if (!selectedMastery) return;

    const mastery: SkillMastery = selectedMastery;

    if (modalMode === "add") {
      const catalogSkill = SKILL_CATALOG_MOCK.find((skill) => skill.name === selectedSkillId);

      if (!catalogSkill) return;

      setGroups((previousGroups) =>
        previousGroups.map((group) =>
          group.id === catalogSkill.categoryId
            ? {
                ...group,
                skills: [
                  ...group.skills,
                  {
                    id: `cv-skill-${Date.now()}`,
                    name: catalogSkill.name,
                    mastery,
                  },
                ],
              }
            : group,
        ),
      );
    }

    if (modalMode === "update" && editingSkillId) {
      setGroups((previousGroups) =>
        previousGroups.map((group) => ({
          ...group,
          skills: group.skills.map((skill) =>
            skill.id === editingSkillId ? { ...skill, mastery } : skill,
          ),
        })),
      );
    }

    handleClose();
  };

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

  const handleDelete = () => {
    if (selectedForRemoval.length === 0) return;

    setGroups((previousGroups) =>
      previousGroups.map((group) => ({
        ...group,
        skills: group.skills.filter((skill) => !selectedForRemoval.includes(skill.id)),
      })),
    );

    setSelectedForRemoval([]);
    setIsRemoving(false);
  };

  const isUpdateChanged =
    modalMode === "update" &&
    editingSkill !== undefined &&
    selectedMastery !== editingSkill.mastery;

  const canConfirm =
    modalMode === "add" ? Boolean(selectedSkillId && selectedMastery) : Boolean(isUpdateChanged);

  return {
    groups,
    modalMode,
    selectedSkillId,
    selectedMastery,
    editingSkill,
    availableSkills,
    isRemoving,
    selectedForRemoval,
    canConfirm,
    handleAdd,
    handleEdit,
    handleClose,
    handleConfirm,
    handleStartRemoving,
    handleCancelRemoving,
    handleToggleRemoval,
    handleDelete,
    setSelectedSkillId,
    setSelectedMastery,
  };
}
