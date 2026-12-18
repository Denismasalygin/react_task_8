import { useCallback, useEffect, useMemo, useState } from "react";

import {
  createSkill,
  createSkillCategory,
  deleteSkill,
  getSkillCatalog,
  getSkillCategories,
} from "../api/skills.api";

import type { BackendCategory } from "../api/skills.api";
import type { SkillCatalogItem } from "./skills.types";

const CREATE_NEW = "__create_new__";

export function useSkillCatalog() {
  const [categories, setCategories] = useState<BackendCategory[]>([]);
  const [skills, setSkills] = useState<SkillCatalogItem[]>([]);

  const [skillName, setSkillName] = useState("");
  const [selectedTypeId, setSelectedTypeId] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

  const [newTypeName, setNewTypeName] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isCreatingType, setIsCreatingType] = useState(false);
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);

  const [skillToDelete, setSkillToDelete] = useState<SkillCatalogItem | null>(null);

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

  const allCategories = useMemo(() => {
    const uniqueCategories = new Map<string, BackendCategory>();

    categories.forEach((category) => {
      uniqueCategories.set(category.id, category);

      category.children?.forEach((child) => {
        uniqueCategories.set(child.id, child);
      });
    });

    return Array.from(uniqueCategories.values());
  }, [categories]);

  const types = useMemo(() => categories.filter((category) => !category.parent_id), [categories]);

  const availableCategories = useMemo(
    () => allCategories.filter((category) => category.parent_id === selectedTypeId),
    [allCategories, selectedTypeId],
  );

  const skillsWithCategories = useMemo(
    () =>
      skills.map((skill) => {
        const category = allCategories.find((item) => item.id === skill.categoryId);

        const type = category?.parent_id
          ? types.find((item) => item.id === category.parent_id)
          : category;

        return {
          ...skill,
          typeName: type?.name ?? "",
          categoryName: category?.parent_id ? category.name : "",
        };
      }),
    [skills, allCategories, types],
  );

  const canCreateSkill = Boolean(
    skillName.trim() &&
    (isCreatingType ? newTypeName.trim() : selectedTypeId) &&
    (isCreatingCategory ? newCategoryName.trim() : selectedCategoryId),
  );

  const handleOpenSkillDialog = () => {
    setSkillName("");
    setSelectedTypeId("");
    setSelectedCategoryId("");
    setNewTypeName("");
    setNewCategoryName("");
    setIsCreatingType(false);
    setIsCreatingCategory(false);
    setIsSkillDialogOpen(true);
  };

  const handleCloseSkillDialog = () => {
    if (isSaving) return;
    setIsSkillDialogOpen(false);
  };

  const handleSelectType = (typeId: string) => {
    if (typeId === CREATE_NEW) {
      setIsCreatingType(true);
      setIsCreatingCategory(true);
      setSelectedTypeId("");
      setSelectedCategoryId("");
      return;
    }

    setIsCreatingType(false);
    setIsCreatingCategory(false);
    setNewTypeName("");
    setNewCategoryName("");
    setSelectedTypeId(typeId);
    setSelectedCategoryId("");
  };

  const handleSelectCategory = (categoryId: string) => {
    if (categoryId === CREATE_NEW) {
      setIsCreatingCategory(true);
      setSelectedCategoryId("");
      return;
    }

    setIsCreatingCategory(false);
    setNewCategoryName("");
    setSelectedCategoryId(categoryId);
  };

  const handleCreateSkill = async () => {
    if (!canCreateSkill || isSaving) return;

    setIsSaving(true);
    setError("");

    try {
      let typeId = selectedTypeId;

      if (isCreatingType) {
        const createdType = await createSkillCategory({
          name: newTypeName.trim(),
          parent_id: null,
        });

        typeId = createdType.id;
      }

      let categoryId = selectedCategoryId;

      if (isCreatingCategory) {
        const createdCategory = await createSkillCategory({
          name: newCategoryName.trim(),
          parent_id: typeId,
        });

        categoryId = createdCategory.id;
      }

      await createSkill({
        name: skillName.trim(),
        category_id: categoryId,
      });

      await loadCatalog();

      setIsSkillDialogOpen(false);
      setSkillName("");
      setSelectedTypeId("");
      setSelectedCategoryId("");
      setNewTypeName("");
      setNewCategoryName("");
      setIsCreatingType(false);
      setIsCreatingCategory(false);
    } catch (error) {
      console.error("Failed to create skill:", error);
      setError("saveError");
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenDeleteDialog = (skill: SkillCatalogItem) => {
    setSkillToDelete(skill);
    setIsDeleteDialogOpen(true);
  };

  const handleCloseDeleteDialog = () => {
    if (isDeleting) return;
    setIsDeleteDialogOpen(false);
    setSkillToDelete(null);
  };

  const handleDeleteSkill = async () => {
    if (!skillToDelete || isDeleting) return;

    setIsDeleting(true);
    setError("");

    try {
      await deleteSkill(skillToDelete.id);
      setSkills((previous) => previous.filter((skill) => skill.id !== skillToDelete.id));
      setIsDeleteDialogOpen(false);
      setSkillToDelete(null);
    } catch (error) {
      console.error("Failed to delete skill:", error);
      setError("deleteError");
      await loadCatalog();
    } finally {
      setIsDeleting(false);
    }
  };

  return {
    types,
    availableCategories,
    skillsWithCategories,
    skillName,
    selectedTypeId,
    selectedCategoryId,
    newTypeName,
    newCategoryName,
    isCreatingType,
    isCreatingCategory,
    skillToDelete,
    isSkillDialogOpen,
    isDeleteDialogOpen,
    isLoading,
    isSaving,
    isDeleting,
    error,
    canCreateSkill,
    setSkillName,
    setSelectedTypeId,
    setSelectedCategoryId,
    setNewTypeName,
    setNewCategoryName,
    handleSelectType,
    handleSelectCategory,
    handleOpenSkillDialog,
    handleCloseSkillDialog,
    handleCreateSkill,
    handleOpenDeleteDialog,
    handleCloseDeleteDialog,
    handleDeleteSkill,
  };
}
