import type { SkillMastery } from "./skills.types";

export const MASTERY_OPTIONS: SkillMastery[] = [
  "Novice",
  "Advanced",
  "Competent",
  "Expert",
  "Master",
];

export const MASTERY_LEVELS: Record<SkillMastery, number> = {
  Novice: 20,
  Advanced: 40,
  Competent: 60,
  Expert: 80,
  Master: 100,
};
