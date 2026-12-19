import { useState, useEffect } from "react";
import { getProfileSkills, getSkillCatalog, getSkillCategories } from "../api/skills.api";
import type { SkillGroup, SkillCatalogItem } from "@/entities/skill/skills.type";
import { flattenCategories } from "./categories";

export function useSkillsSection(userId: string) {
  const [groups, setGroups] = useState<SkillGroup[]>([]);
  const [catalog, setCatalog] = useState<SkillCatalogItem[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.all([getProfileSkills(userId), getSkillCatalog(), getSkillCategories()])
      .then(([skills, items, tree]) => {
        if (!active) return;
        const categories = flattenCategories(tree);
        const grouped = new Map<string, SkillGroup>();
        for (const category of categories.sort((a, b) => a.order - b.order)) {
          grouped.set(category.id, { id: category.id, title: category.name, skills: [] });
        }
        for (const skill of skills) {
          const group = grouped.get(skill.categoryId) ?? {
            id: skill.categoryId,
            title: skill.categoryId,
            skills: [],
          };
          grouped.set(skill.categoryId, group);
          group.skills.push({ id: skill.id, name: skill.name, mastery: skill.mastery });
        }
        setCatalog(items);
        setGroups([...grouped.values()].filter((group) => group.skills.length));
        setFailed(false);
      })
      .catch(() => {
        if (active) setFailed(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [userId, revision]);
  function reload() {
    setLoading(true);
    setRevision((n) => n + 1);
  }
  return { groups, catalog, isLoading, failed, reload };
}
