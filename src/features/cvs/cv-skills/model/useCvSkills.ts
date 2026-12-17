import { useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

import {
  getSkillCatalog,
  getSkillCategories,
  type BackendCategory,
} from "@/features/skills/api/skills.api";

import type {
  ProfileSkill,
  SkillGroup,
  SkillMastery,
  ModalMode,
  SkillCatalogItem,
} from "@/features/skills/model/skills.types";

import { getCvById, type Cv } from "../../cvs-section/api/cvs.api";

import { addCvSkill, updateCvSkill, deleteCvSkill } from "../api/cv-skills.api";

function flattenCategories(categories: BackendCategory[]): BackendCategory[] {
  return categories.flatMap((category) => [
    category,
    ...flattenCategories(category.children ?? []),
  ]);
}

function mapCvSkills(cv: Cv, categories: BackendCategory[]): SkillGroup[] {
  const categoryMap = new Map(
    flattenCategories(categories).map((category) => [category.id, category.name]),
  );

  const groupsMap = new Map<string, SkillGroup>();

  cv.skills.forEach((skill) => {
    const categoryId = skill.categoryId;

    if (!groupsMap.has(categoryId)) {
      groupsMap.set(categoryId, {
        id: categoryId,
        title: categoryMap.get(categoryId) ?? categoryId,
        skills: [],
      });
    }

    groupsMap.get(categoryId)?.skills.push({
      id: skill.id,
      name: skill.name,
      mastery: skill.mastery as SkillMastery,
    });
  });

  return Array.from(groupsMap.values());
}

export function useCvSkills(
  cvId: string,
  groups: SkillGroup[],
  setGroups: Dispatch<SetStateAction<SkillGroup[]>>,
) {
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedSkillId, setSelectedSkillId] = useState("");
  const [selectedMastery, setSelectedMastery] = useState<SkillMastery | "">("");
  const [editingSkillId, setEditingSkillId] = useState<string | null>(null);

  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedForRemoval, setSelectedForRemoval] = useState<string[]>([]);

  const [skillCatalog, setSkillCatalog] = useState<SkillCatalogItem[]>([]);
  const [categories, setCategories] = useState<BackendCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    Promise.all([getCvById(cvId), getSkillCatalog(), getSkillCategories()])
      .then(([cv, catalog, categoryList]) => {
        if (isCancelled) return;

        setSkillCatalog(catalog);
        setCategories(categoryList);
        setGroups(mapCvSkills(cv, categoryList));
        setError(null);
      })
      .catch((error) => {
        if (isCancelled) return;

        setError(error instanceof Error ? error.message : "Failed to load CV skills");
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [cvId, setGroups]);

  const allSkills = useMemo(() => groups.flatMap((group) => group.skills), [groups]);

  const availableSkills = useMemo(
    () =>
      skillCatalog.filter(
        (catalogSkill) => !allSkills.some((skill) => skill.name === catalogSkill.name),
      ),
    [skillCatalog, allSkills],
  );

  const editingSkill = allSkills.find((skill) => skill.id === editingSkillId);

  const handleAdd = () => {
    setSelectedSkillId("");
    setSelectedMastery("");
    setEditingSkillId(null);
    setModalMode("add");
    setError(null);
  };

  const handleEdit = (skill: ProfileSkill) => {
    if (isRemoving) return;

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

  const handleConfirm = async () => {
    if (!selectedMastery || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      let updatedCv: Cv;

      if (modalMode === "add") {
        const catalogSkill = skillCatalog.find((skill) => skill.name === selectedSkillId);

        if (!catalogSkill) return;

        updatedCv = await addCvSkill(cvId, {
          name: catalogSkill.name,
          categoryId: catalogSkill.categoryId,
          mastery: selectedMastery,
        });
      } else if (modalMode === "update" && editingSkillId) {
        updatedCv = await updateCvSkill(cvId, editingSkillId, {
          mastery: selectedMastery,
        });
      } else {
        return;
      }

      setGroups(mapCvSkills(updatedCv, categories));
      setModalMode(null);
      setEditingSkillId(null);
      setSelectedSkillId("");
      setSelectedMastery("");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to save CV skill");
    } finally {
      setIsSubmitting(false);
    }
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

  const handleDelete = async () => {
    if (selectedForRemoval.length === 0 || isSubmitting) return;

    try {
      setIsSubmitting(true);
      setError(null);

      let updatedCv: Cv | null = null;

      for (const skillId of selectedForRemoval) {
        updatedCv = await deleteCvSkill(cvId, skillId);
        setGroups(mapCvSkills(updatedCv, categories));
      }

      if (updatedCv) {
        setGroups(mapCvSkills(updatedCv, categories));
      }

      setSelectedForRemoval([]);
      setIsRemoving(false);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete CV skills");
    } finally {
      setIsSubmitting(false);
    }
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
    groups,
    modalMode,
    selectedSkillId,
    selectedMastery,
    editingSkill,
    availableSkills,
    isRemoving,
    selectedForRemoval,
    canConfirm,
    isLoading,
    isSubmitting,
    error,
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
