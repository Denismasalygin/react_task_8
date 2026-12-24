import type { BackendCategory } from "../api/skills.api.type";
import { useState } from "react";
import { createSkill, createSkillCategory } from "../api/skills.api";
import type { SkillDraft, CreatedType, CreatedCategory } from "./skillCatalog.type";
export const CREATE_NEW = "__create_new__";

export function useSkillCreation(onCreated: () => void, categories: BackendCategory[] = []) {
  const [draft, setDraft] = useState<SkillDraft>({
    skillName: "",
    selectedTypeId: "",
    selectedCategoryId: "",
    newTypeName: "",
    newCategoryName: "",
  });
  const [isSaving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  function change(patch: Partial<SkillDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }
  const { skillName, selectedTypeId, selectedCategoryId, newTypeName, newCategoryName } = draft;
  const newType = selectedTypeId === CREATE_NEW;
  const newCategory = selectedCategoryId === CREATE_NEW;
  const [submitted, setSubmitted] = useState(false);
  const missing = {
    skillName: !skillName.trim(),
    type: newType ? !newTypeName.trim() : !selectedTypeId,
    category:
      Boolean(selectedTypeId) && (newCategory ? !newCategoryName.trim() : !selectedCategoryId),
  };
  const errors = submitted ? missing : null;

  const [createdType, setCreatedType] = useState<CreatedType>();
  const [createdCategory, setCreatedCategory] = useState<CreatedCategory>();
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
      let categoryId = selectedCategoryId;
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
      await createSkill({ name: skillName.trim(), category_id: categoryId });
      onCreated();
    } catch {
      setFailed(true);
    } finally {
      setSaving(false);
    }
  }
  return { draft, change, isSaving, failed, errors, handleCreateSkill };
}
