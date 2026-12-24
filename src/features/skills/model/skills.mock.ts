import { SkillMastery } from "@/entities/skill/skills.type";
import type { SkillCatalogItem, SkillGroup } from "@/entities/skill/skills.type";

export const SKILL_CATALOG_MOCK: SkillCatalogItem[] = [
  { id: "js", name: "JavaScript", categoryId: "programming" },
  { id: "ts", name: "TypeScript", categoryId: "programming" },
  { id: "python", name: "Python", categoryId: "programming" },
  { id: "html", name: "HTML5", categoryId: "frontend" },
  { id: "css", name: "CSS3", categoryId: "frontend" },
  { id: "react", name: "React", categoryId: "frontend" },
  { id: "next", name: "Next.js", categoryId: "frontend" },
];

export const INITIAL_GROUPS_MOCK: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming languages",
    skills: [
      { id: "1", name: "JavaScript", mastery: SkillMastery.Master },
      { id: "2", name: "TypeScript", mastery: SkillMastery.Expert },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { id: "3", name: "HTML5", mastery: SkillMastery.Master },
      { id: "4", name: "CSS3", mastery: SkillMastery.Master },
      { id: "5", name: "React", mastery: SkillMastery.Master },
    ],
  },
];
