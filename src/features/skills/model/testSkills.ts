import { beforeEach, vi } from "vitest";

import { INITIAL_GROUPS_MOCK, SKILL_CATALOG_MOCK } from "./skills.mock";
import { SkillMastery } from "@/entities/skill/skills.type";
import * as api from "../api/skills.api";

export function setupSkillApi() {
  beforeEach(() => {
    let rows = INITIAL_GROUPS_MOCK.flatMap((group) =>
      group.skills.map((skill) => ({
        ...skill,
        categoryId: group.id,
      })),
    );

    vi.mocked(api.getProfileSkills).mockImplementation(async () => rows);

    vi.mocked(api.getSkillCatalog).mockResolvedValue(SKILL_CATALOG_MOCK);

    vi.mocked(api.getSkillCategories).mockResolvedValue(
      INITIAL_GROUPS_MOCK.map((group, order) => ({
        id: group.id,
        name: group.title,
        order,
        parent_id: null,
        children: [],
        _count: { skills: group.skills.length },
      })),
    );

    vi.mocked(api.addProfileSkill).mockImplementation(async (_, data) => {
      const catalogSkill = SKILL_CATALOG_MOCK.find((skill) => skill.id === data.skillId);

      if (!catalogSkill) {
        throw new Error("Skill not found");
      }

      rows = [
        ...rows,
        {
          id: "new",
          name: catalogSkill.name,
          categoryId: catalogSkill.categoryId,
          mastery: data.mastery as SkillMastery,
        },
      ];
    });

    vi.mocked(api.updateProfileSkill).mockImplementation(async (_, id, data) => {
      rows = rows.map((row) =>
        row.id === id ? { ...row, mastery: data.mastery as SkillMastery } : row,
      );
    });

    vi.mocked(api.deleteProfileSkill).mockImplementation(async (_, id) => {
      rows = rows.filter((row) => row.id !== id);
    });
  });
}
