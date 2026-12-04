import type { NavigationLink } from "./navigationLink.types";

import { EmployeesIcon, SkillsIcon, LanguagesIcon, ResumeIcon } from "@/shared/ui/icons";

export const navigationLinks = {
  employees: {
    path: "/employees",
    icon: EmployeesIcon,
  },
  skills: {
    path: "/skills",
    icon: SkillsIcon,
  },
  languages: {
    path: "/languages",
    icon: LanguagesIcon,
  },
  resume: {
    path: "/resume",
    icon: ResumeIcon,
  },
} satisfies Record<string, NavigationLink>;
