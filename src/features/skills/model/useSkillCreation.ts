import { useState } from "react";

import { apiFetch } from "@/shared/lib/api";
import { createSkill, createSkillCategory } from "../api/skills.api";
import type { BackendCategory, CreateSkillData } from "../api/skills.api.type";
import type { CreatedCategory, CreatedType, SkillDraft, SkillMenu } from "./skillCatalog.type";

export const CREATE_NEW = "__create_new__";

async function updateSkill(id: string, data: CreateSkillData) {
  const response = await apiFetch(`/reference/skills/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update skill");
  }
}

export function useSkillCreation(
  onCreated: () => void,
  categories: BackendCategory[] = [],
  skill?: SkillMenu["skill"],
) {
  const [draft, setDraft] = useState<SkillDraft>(() => {
    const category = categories.find((item) => item.id === skill?.categoryId);

    return {
      skillName: skill?.name ?? "",
      selectedTypeId: category?.parent_id ?? category?.id ?? "",
      selectedCategoryId: category?.parent_id ? category.id : "",
      newTypeName: "",
      newCategoryName: "",
    };
  });

  const [isSaving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [createdType, setCreatedType] = useState<CreatedType>();
  const [createdCategory, setCreatedCategory] = useState<CreatedCategory>();

  function change(patch: Partial<SkillDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  const { skillName, selectedTypeId, selectedCategoryId, newTypeName, newCategoryName } = draft;
  const newType = selectedTypeId === CREATE_NEW;
  const newCategory = selectedCategoryId === CREATE_NEW;
  const missing = {
    skillName: !skillName.trim(),
    type: newType ? !newTypeName.trim() : !selectedTypeId,
    category:
      Boolean(selectedTypeId) &&
      (newCategory ? !newCategoryName.trim() : !skill && !selectedCategoryId),
  };
  const errors = submitted ? missing : null;

  async function handleCreateSkill() {
    if (isSaving) return;

    setSubmitted(true);
    setFailed(false);
    if (Object.values(missing).some(Boolean)) return;

    setSaving(true);

    try {
      let typeId = selectedTypeId;

      if (newType) {
        const name = newTypeName.trim();
        const type =
          createdType?.name === name
            ? createdType
            : (categories.find((item) => item.name === name && !item.parent_id) ??
              (await createSkillCategory({ name, parent_id: null })));

        typeId = type.id;
        setCreatedType({ id: typeId, name });
      }

      let categoryId = selectedCategoryId || typeId;

      if (newCategory) {
        const name = newCategoryName.trim();
        const category =
          createdCategory?.name === name && createdCategory.parent === typeId
            ? createdCategory
            : (categories.find((item) => item.name === name && item.parent_id === typeId) ??
              (await createSkillCategory({ name, parent_id: typeId })));

        categoryId = category.id;
        setCreatedCategory({ id: categoryId, name, parent: typeId });
      }

      const data = { name: skillName.trim(), category_id: categoryId };

      if (skill) {
        await updateSkill(skill.id, data);
      } else {
        await createSkill(data);
      }

      onCreated();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }

  return { draft, change, isSaving, failed, errors, handleCreateSkill };
}
