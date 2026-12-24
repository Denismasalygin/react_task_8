import type { NavigationLink } from "./navigationLink.type";

import { APP_ROUTES } from "@/shared/constants/app-routes";

import {
  EmployeesIcon,
  SkillsIcon,
  LanguagesIcon,
  ResumeIcon,
  ProjectsIcon,
  DepartmentsIcon,
  PositionsIcon,
} from "@/shared/ui/icons";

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

export const adminNavigationLinks = {
  employees: {
    path: APP_ROUTES.employees,
    icon: EmployeesIcon,
  },
  projects: {
    path: APP_ROUTES.projects,
    icon: ProjectsIcon,
  },
  resume: {
    path: APP_ROUTES.resume,
    icon: ResumeIcon,
  },
  departments: {
    path: APP_ROUTES.departments,
    icon: DepartmentsIcon,
  },
  positions: {
    path: APP_ROUTES.positions,
    icon: PositionsIcon,
  },
  skills: {
    path: APP_ROUTES.skills,
    icon: SkillsIcon,
  },
  languages: {
    path: APP_ROUTES.languages,
    icon: LanguagesIcon,
  },
} satisfies Record<string, NavigationLink>;

export const primaryLinks = new Set(["employees", "skills", "languages"]);
