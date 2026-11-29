import type { NavigationLink } from "./navigationLink.types";

import {
  EmployeesIcon,
  SkillsIcon,
  LanguagesIcon,
  ResumeIcon,
} from "@/shared/ui/icons";

export const navigationLinks = {
  employees: {
    label: "Сотрудники",
    path: "/employees",
    icon: EmployeesIcon,
  },
  skills: {
    label: "Навыки",
    path: "/skills",
    icon: SkillsIcon,
  },
  languages: {
    label: "Языки",
    path: "/languages",
    icon: LanguagesIcon,
  },
  resume: {
    label: "Резюме",
    path: "/resume",
    icon: ResumeIcon,
  },
} satisfies Record<string, NavigationLink>;
