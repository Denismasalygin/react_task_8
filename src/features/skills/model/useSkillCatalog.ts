import { useEffect, useMemo, useState } from "react";
import { getSkillCatalog, getSkillCategories, deleteSkill } from "../api/skills.api";
import type { BackendCategory } from "../api/skills.api.type";
import type { SkillCatalogItem } from "@/entities/skill/skills.type";
import { flattenCategories } from "./categories";

export function useSkillCatalog() {
  const [categories, setCategories] = useState<BackendCategory[]>([]);
  const [skills, setSkills] = useState<SkillCatalogItem[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.all([getSkillCategories(), getSkillCatalog()])
      .then(([tree, items]) => {
        if (!active) return;
        setCategories(flattenCategories(tree));
        setSkills(items);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [revision]);
  function reload() {
    setLoading(true);
    setError(false);
    setRevision((n) => n + 1);
  }
  function remove(id: string) {
    setSkills((items) => items.filter((item) => item.id !== id));
  }
  const skillsWithCategories = useMemo(() => {
    const lookup = new Map(categories.map((item) => [item.id, item]));
    return skills.map((skill) => {
      const category = lookup.get(skill.categoryId);
      const type = category?.parent_id ? lookup.get(category.parent_id) : category;
      return {
        ...skill,
        typeName: type?.name ?? "",
        categoryName: category?.parent_id ? category.name : "",
      };
    });
  }, [categories, skills]);
  return { categories, skillsWithCategories, isLoading, error, reload, remove };
}

export function useSkillDeletion(remove: (id: string) => void) {
  const [skillToDelete, setSkill] = useState<SkillCatalogItem | null>(null);
  const [isDeleting, setDeleting] = useState(false);
  const [failed, setFailed] = useState(false);
  function select(skill: SkillCatalogItem | null) {
    if (isDeleting) return;
    setFailed(false);
    setSkill(skill);
  }
  async function handleDeleteSkill() {
    if (!skillToDelete || isDeleting) return;
    setDeleting(true);
    setFailed(false);
    try {
      await deleteSkill(skillToDelete.id);
      remove(skillToDelete.id);
      setSkill(null);
    } catch {
      setFailed(true);
    } finally {
      setDeleting(false);
    }
  }
  return { skillToDelete, isDeleting, failed, select, handleDeleteSkill };
}
