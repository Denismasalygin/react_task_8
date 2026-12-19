import type { UpdateProjectData, CreateProjectData } from "./projects.service.type";
import { prisma } from "../../lib/prisma";
import { environment } from "./environment";

export const getProjects = (search?: string) =>
  prisma.project.findMany({
    where: search
      ? {
          OR: [
            { name: { contains: search } },
            { internal_name: { contains: search } },
            { domain: { contains: search } },
            { environment: { some: { name: { contains: search } } } },
          ],
        }
      : undefined,
    include: { environment },
    orderBy: { name: "asc" },
  });

export const getProjectById = (id: string) =>
  prisma.project.findUnique({ where: { id }, include: { environment, cv_projects: true } });

async function catalogLinks(skillIds: string[]) {
  const ids = [...new Set(skillIds)];
  if (ids.length && (await prisma.skill.count({ where: { id: { in: ids } } })) !== ids.length)
    throw new Error("INVALID_SKILL");
  return ids.map((id) => ({ id }));
}

function checkPeriod(start: Date, end: Date | null) {
  if (end && start > end) throw new Error("INVALID_PERIOD");
}

export async function createProject({
  skillIds = [],
  start_date,
  end_date,
  ...fields
}: CreateProjectData) {
  const start = new Date(start_date);
  const end = end_date ? new Date(end_date) : null;
  checkPeriod(start, end);
  return prisma.project.create({
    data: {
      ...fields,
      internal_name: fields.name,
      start_date: start,
      end_date: end,
      environment: { connect: await catalogLinks(skillIds) },
    },
    include: { environment },
  });
}

export async function updateProject(
  id: string,
  { skillIds, start_date, end_date, ...fields }: UpdateProjectData,
) {
  const current = await prisma.project.findUnique({ where: { id } });
  if (!current) throw new Error("PROJECT_NOT_FOUND");
  const start = start_date ? new Date(start_date) : current.start_date;
  const end = end_date === undefined ? current.end_date : end_date ? new Date(end_date) : null;
  checkPeriod(start, end);
  return prisma.project.update({
    where: { id },
    data: {
      ...fields,
      ...(fields.name && current.name === current.internal_name && { internal_name: fields.name }),
      ...(start_date !== undefined && { start_date: start }),
      ...(end_date !== undefined && { end_date: end }),
      ...(skillIds !== undefined && { environment: { set: await catalogLinks(skillIds) } }),
    },
    include: { environment },
  });
}

export async function deleteProject(id: string) {
  const result = await prisma.project.deleteMany({ where: { id } });
  if (!result.count) throw new Error("PROJECT_NOT_FOUND");
}
