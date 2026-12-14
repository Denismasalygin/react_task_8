import { SkillMastery } from "@/features/skills/model/skills.types";
import type { SkillGroup } from "@/features/skills/model/skills.types";

export function getInitialCvSkillsMock(): SkillGroup[] {
  return [
    {
      id: "programming",
      title: "Programming languages",
      skills: [
        {
          id: "cv-skill-1",
          name: "JavaScript",
          mastery: SkillMastery.Expert,
        },
        {
          id: "cv-skill-2",
          name: "TypeScript",
          mastery: SkillMastery.Competent,
        },
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      skills: [
        {
          id: "cv-skill-3",
          name: "React",
          mastery: SkillMastery.Expert,
        },
        {
          id: "cv-skill-4",
          name: "Redux",
          mastery: SkillMastery.Master,
        },
      ],
    },
    {
      id: "backend",
      title: "Backend",
      skills: [
        {
          id: "cv-skill-5",
          name: "gRPC",
          mastery: SkillMastery.Competent,
        },
      ],
    },
  ];
}
