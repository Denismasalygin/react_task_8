export const environment = {
  select: { id: true, name: true, category_id: true },
  orderBy: { name: "asc" },
} as const;

export const projectsWithEnvironment = {
  include: { project: { select: { environment, start_date: true, end_date: true } } },
} as const;
