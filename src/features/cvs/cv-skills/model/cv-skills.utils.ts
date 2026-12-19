import type { Cv } from "../../cvs-section/api/cvs.api.type";

import type { BackendCategory } from "@/features/skills/api/skills.api.type";

import type { SkillGroup, SkillMastery } from "@/entities/skill/skills.type";

import { flattenCategories } from "@/features/skills/model/categories";
export function mapCvSkills(cv: Cv, categories: BackendCategory[]): SkillGroup[] {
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
