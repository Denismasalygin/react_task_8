import { SkillMastery } from "@/entities/skill/skills.type";

export const MASTERY_OPTIONS: SkillMastery[] = [
  SkillMastery.Novice,
  SkillMastery.Advanced,
  SkillMastery.Competent,
  SkillMastery.Expert,
  SkillMastery.Master,
];

export const MASTERY_LEVELS: Record<SkillMastery, number> = {
  [SkillMastery.Novice]: 20,
  [SkillMastery.Advanced]: 40,
  [SkillMastery.Competent]: 60,
  [SkillMastery.Expert]: 80,
  [SkillMastery.Master]: 100,
};
