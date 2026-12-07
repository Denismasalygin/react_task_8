import type { NavigationLink } from "./navigationLink.types";
import { APP_ROUTES } from "@/shared/constants/app-routes";
import { EmployeesIcon, SkillsIcon, LanguagesIcon, ResumeIcon } from "@/shared/ui/icons";

export const navigationLinks = {
  employees: {
    path: APP_ROUTES.employees,
    icon: EmployeesIcon,
  },
  skills: {
    path: APP_ROUTES.skills,
    icon: SkillsIcon,
  },
  languages: {
    path: APP_ROUTES.languages,
    icon: LanguagesIcon,
  },
  resume: {
    path: APP_ROUTES.resume,
    icon: ResumeIcon,
  },
} satisfies Record<string, NavigationLink>;
