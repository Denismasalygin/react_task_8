import type { Cv } from "../../cvs-section/api/cvs.api.type";
import type { BackendCategory } from "@/features/skills/api/skills.api.type";
import type { SkillGroup, SkillMastery } from "@/entities/skill/skills.type";

import { flattenCategories } from "@/features/skills/model/categories";

export function mapCvSkills(cv: Cv, categories: BackendCategory[]): SkillGroup[] {
  const categoryMap = new Map(
    flattenCategories(categories).map((category) => [category.id, category.name]),
  );

  const groupsMap = new Map<string, SkillGroup>();

  cv.skills.forEach((cvSkill) => {
    const categoryId = cvSkill.skill.category_id;

    if (!groupsMap.has(categoryId)) {
      groupsMap.set(categoryId, {
        id: categoryId,
        title: categoryMap.get(categoryId) ?? cvSkill.skill.category.name,
        skills: [],
      });
    }

    groupsMap.get(categoryId)?.skills.push({
      id: cvSkill.id,
      name: cvSkill.skill.name,
      mastery: cvSkill.mastery as SkillMastery,
    });
  });

  return Array.from(groupsMap.values());
}
