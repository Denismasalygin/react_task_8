import { useCallback, useEffect, useMemo, useState } from "react";

import {
  createSkill,
  createSkillCategory,
  deleteSkill,
  deleteSkillCategory,
  getSkillCatalog,
  getSkillCategories,
} from "../api/skills.api";

import type { BackendCategory } from "../api/skills.api";
import type { SkillCatalogItem } from "./skills.types";

export function useSkillCatalog() {
  const [categories, setCategories] = useState<BackendCategory[]>([]);
  const [skills, setSkills] = useState<SkillCatalogItem[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([]);
  const [categoryName, setCategoryName] = useState("");
  const [skillName, setSkillName] = useState("");
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [isSkillDialogOpen, setIsSkillDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const loadCatalog = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const [categoriesResult, skillsResult] = await Promise.all([
        getSkillCategories(),
        getSkillCatalog(),
      ]);

      setCategories(categoriesResult);
      setSkills(skillsResult);
    } catch (error) {
      console.error("Failed to load skill catalog:", error);
      setError("loadError");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    Promise.all([getSkillCategories(), getSkillCatalog()])
      .then(([categoriesResult, skillsResult]) => {
        if (!isMounted) return;

        setCategories(categoriesResult);
        setSkills(skillsResult);
      })
      .catch((error) => {
        console.error("Failed to load skill catalog:", error);

        if (isMounted) {
          setError("loadError");
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const selectedCategory = useMemo(
    () => categories.find((category) => category.id === selectedCategoryId) ?? null,
    [categories, selectedCategoryId],
  );

  const categorySkills = useMemo(
    () => skills.filter((skill) => skill.categoryId === selectedCategoryId),
    [skills, selectedCategoryId],
  );

  const categoriesToDelete = useMemo(
    () => categories.filter((category) => selectedCategoryIds.includes(category.id)),
    [categories, selectedCategoryIds],
  );

  const skillsToDelete = useMemo(
    () => skills.filter((skill) => selectedSkillIds.includes(skill.id)),
    [skills, selectedSkillIds],
  );

  const hasSelectedItems = selectedCategoryIds.length > 0 || selectedSkillIds.length > 0;

  const canAddCategory = Boolean(categoryName.trim());
  const canAddSkill = Boolean(skillName.trim() && selectedCategoryId);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
  };

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategoryIds((previous) =>
      previous.includes(categoryId)
        ? previous.filter((id) => id !== categoryId)
        : [...previous, categoryId],
    );
  };

  const handleToggleSkill = (skillId: string) => {
    setSelectedSkillIds((previous) =>
      previous.includes(skillId) ? previous.filter((id) => id !== skillId) : [...previous, skillId],
    );
  };

  const handleOpenCategoryDialog = () => {
    setCategoryName("");
    setIsCategoryDialogOpen(true);
  };

  const handleCloseCategoryDialog = () => {
    if (isSaving) return;
    setIsCategoryDialogOpen(false);
  };

  const handleOpenSkillDialog = () => {
    if (!selectedCategoryId) return;

    setSkillName("");
    setIsSkillDialogOpen(true);
  };

  const handleCloseSkillDialog = () => {
    if (isSaving) return;
    setIsSkillDialogOpen(false);
  };

  const handleCreateCategory = async () => {
    if (!canAddCategory || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      const category = await createSkillCategory({
        name: categoryName.trim(),
      });

      await loadCatalog();
      setSelectedCategoryId(category.id);
      setCategoryName("");
      setIsCategoryDialogOpen(false);
    } catch (error) {
      console.error("Failed to create skill category:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCreateSkill = async () => {
    if (!canAddSkill || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      await createSkill({
        name: skillName.trim(),
        category_id: selectedCategoryId,
      });

      await loadCatalog();
      setSkillName("");
      setIsSkillDialogOpen(false);
    } catch (error) {
      console.error("Failed to create skill:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteDialog = () => {
    if (!hasSelectedItems) return;
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;
    setIsDeleteDialogOpen(false);
  };

  const handleDeleteSelected = async () => {
    if (!hasSelectedItems || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      const categoryIds = new Set(selectedCategoryIds);

      await Promise.all(selectedCategoryIds.map((categoryId) => deleteSkillCategory(categoryId)));

      const remainingSkillIds = selectedSkillIds.filter((skillId) => {
        const skill = skills.find((item) => item.id === skillId);
        return skill && !categoryIds.has(skill.categoryId);
      });

      await Promise.all(remainingSkillIds.map((skillId) => deleteSkill(skillId)));

      if (categoryIds.has(selectedCategoryId)) {
        setSelectedCategoryId("");
      }

      setSelectedCategoryIds([]);
      setSelectedSkillIds([]);
      setIsDeleteDialogOpen(false);

      await loadCatalog();
    } catch (error) {
      console.error("Failed to delete selected catalog items:", error);
      setError("deleteError");
      await loadCatalog();
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    categories,
    skills,
    selectedCategory,
    selectedCategoryId,
    categorySkills,
    selectedCategoryIds,
    selectedSkillIds,
    categoriesToDelete,
    skillsToDelete,
    categoryName,
    skillName,
    isCategoryDialogOpen,
    isSkillDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    hasSelectedItems,
    canAddCategory,
    canAddSkill,
    setCategoryName,
    setSkillName,
    handleSelectCategory,
    handleToggleCategory,
    handleToggleSkill,
    handleOpenCategoryDialog,
    handleCloseCategoryDialog,
    handleOpenSkillDialog,
    handleCloseSkillDialog,
    handleCreateCategory,
    handleCreateSkill,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteSelected,
    loadCatalog,
  };
}
