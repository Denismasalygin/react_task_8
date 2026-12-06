import type { SkillCatalogItem, SkillGroup } from "./skills.types";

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
      { id: "1", name: "JavaScript", mastery: "Master" },
      { id: "2", name: "TypeScript", mastery: "Expert" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { id: "3", name: "HTML5", mastery: "Master" },
      { id: "4", name: "CSS3", mastery: "Master" },
      { id: "5", name: "React", mastery: "Master" },
    ],
  },
];
