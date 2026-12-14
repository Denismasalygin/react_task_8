import { useCallback, useEffect, useMemo, useState } from "react";

import {
  addProfileSkill,
  deleteProfileSkill,
  getProfileSkills,
  getSkillCatalog,
  getSkillCategories,
  updateProfileSkill,
} from "../api/skills.api";

import type { BackendCategory } from "../api/skills.api";

import type {
  ModalMode,
  ProfileSkill,
  SkillMastery,
  SkillGroup,
  SkillCatalogItem,
} from "./skills.types";

export function useSkillsSection(userId: string, isEditable: boolean) {
  const [groups, setGroups] = useState<SkillGroup[]>([]);
  const [catalog, setCatalog] = useState<SkillCatalogItem[]>([]);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [selectedMastery, setSelectedMastery] = useState<SkillMastery | "">("");
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const buildGroups = useCallback(
    (
      profileSkills: ProfileSkill[],
      skillCatalog: SkillCatalogItem[],
      categories: BackendCategory[],
    ): SkillGroup[] => {
      const categoryMap = new Map(categories.map((category) => [category.id, category]));

      const groupedSkills = new Map<string, ProfileSkill[]>();

      profileSkills.forEach((skill) => {
        const catalogSkill = skillCatalog.find((item) => item.name === skill.name);

        if (!catalogSkill || !categoryMap.has(catalogSkill.categoryId)) return;

        const currentSkills = groupedSkills.get(catalogSkill.categoryId) ?? [];

        currentSkills.push(skill);
        groupedSkills.set(catalogSkill.categoryId, currentSkills);
      });

      return [...groupedSkills.entries()]
        .map(([categoryId, skills]) => {
          const category = categoryMap.get(categoryId)!;

          return {
            id: category.id,
            title: category.name,
            skills,
          };
        })
        .sort((a, b) => (categoryMap.get(a.id)?.order ?? 0) - (categoryMap.get(b.id)?.order ?? 0));
    },
    [],
  );

  const loadSkills = useCallback(async () => {
    const [profileSkills, skillCatalog, categories] = await Promise.all([
      getProfileSkills(userId),
      getSkillCatalog(),
      getSkillCategories(),
    ]);

    setCatalog(skillCatalog);
    setGroups(buildGroups(profileSkills, skillCatalog, categories));
  }, [userId, buildGroups]);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        await loadSkills();
      } catch (error) {
        if (isMounted) {
          console.error("Failed to load profile skills:", error);
        }
      }
    };

    void load();

    return () => {
      isMounted = false;
    };
  }, [loadSkills]);

  const allSkills = useMemo(() => groups.flatMap((group) => group.skills), [groups]);

  const availableSkills = useMemo(
    () =>
      catalog.filter(
        (catalogSkill) => !allSkills.some((skill) => skill.name === catalogSkill.name),
      ),
    [catalog, allSkills],
  );

  const editingSkill = allSkills.find((skill) => skill.id === editingSkillId);

  const handleAdd = () => {
    if (!isEditable) return;

    setSelectedSkillId("");
    setSelectedMastery("");
    setEditingSkillId(null);
    setModalMode("add");
  };

  const handleEdit = (skill: ProfileSkill) => {
    if (!isEditable || isRemoving) return;

    setEditingSkillId(skill.id);
    setSelectedSkillId(skill.name);
    setSelectedMastery(skill.mastery);
    setModalMode("update");
  };

  const handleClose = () => {
    setModalMode(null);
    setEditingSkillId(null);
  };

  const handleConfirm = async () => {
    if (!isEditable || !selectedMastery) return;

    try {
      if (modalMode === "add") {
        const catalogSkill = catalog.find((skill) => skill.name === selectedSkillId);

        if (!catalogSkill) return;

        await addProfileSkill(userId, {
          name: catalogSkill.name,
          categoryId: catalogSkill.categoryId,
          mastery: selectedMastery,
        });
      }

      if (modalMode === "update" && editingSkillId) {
        await updateProfileSkill(userId, editingSkillId, {
          mastery: selectedMastery,
        });
      }

      await loadSkills();
      handleClose();
    } catch (error) {
      console.error("Failed to save profile skill:", error);
    }
  };

  const handleStartRemoving = () => {
    if (!isEditable) return;

    setIsRemoving(true);
    setSelectedForRemoval([]);
  };

  const handleCancelRemoving = () => {
    setIsRemoving(false);
    setSelectedForRemoval([]);
  };

  const handleToggleRemoval = (skillId: string) => {
    if (!isRemoving) return;

    setSelectedForRemoval((previous) =>
      previous.includes(skillId) ? previous.filter((id) => id !== skillId) : [...previous, skillId],
    );
  };

  const handleDelete = async () => {
    if (!isEditable || selectedForRemoval.length === 0) return;

    try {
      await Promise.all(selectedForRemoval.map((skillId) => deleteProfileSkill(userId, skillId)));

      await loadSkills();
      setSelectedForRemoval([]);
      setIsRemoving(false);
    } catch (error) {
      console.error("Failed to delete profile skills:", error);
    }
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
