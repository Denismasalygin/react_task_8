export const APP_ROUTES = {
  employees: "/employees",
  settings: "/settings",
  projects: "/projects",
  resume: "/cvs",
  departments: "/departments",
  positions: "/positions",
  skills: "/skills",
  languages: "/languages",

  login: "/auth/login",
  signup: "/auth/signup",
  forgotPassword: "/auth/forgot-password",
  resetPassword: "/auth/reset-password",
} as const;

export const getUserProfilePath = (userId: string) =>
  `/users/${encodeURIComponent(userId)}/profile`;
