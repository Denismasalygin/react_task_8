import { prisma } from "../../lib/prisma";

export const getProjects = async (search?: string) => {
  return prisma.project.findMany({
    where: search
      ? {
          OR: [
            { name: { contains: search } },
            { internal_name: { contains: search } },
            { domain: { contains: search } },
          ],
        }
      : undefined,
    orderBy: { name: "asc" },
  });
};

export const getProjectById = async (projectId: string) => {
  return prisma.project.findUnique({
    where: { id: projectId },
    include: { cv_projects: true },
  });
};

export const createProject = async (data: {
  name: string;
  internal_name: string;
  domain: string;
  start_date: string;
  end_date?: string | null;
  description: string;
}) => {
  return prisma.project.create({
    data: {
      ...data,
      start_date: new Date(data.start_date),
      end_date: data.end_date ? new Date(data.end_date) : null,
    },
  });
};

export const updateProject = async (
  projectId: string,
  data: {
    name?: string;
    internal_name?: string;
    domain?: string;
    start_date?: string;
    end_date?: string | null;
    description?: string;
  },
) => {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true },
  });

  if (!project) {
    throw new Error("PROJECT_NOT_FOUND");
  }

  return prisma.project.update({
    where: { id: projectId },
    data: {
      ...data,
      ...(data.start_date !== undefined && {
        start_date: new Date(data.start_date),
      }),
      ...(data.end_date !== undefined && {
        end_date: data.end_date ? new Date(data.end_date) : null,
      }),
    },
  });
};

export const deleteProject = async (projectId: string) => {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true },
  });

  if (!project) {
    throw new Error("PROJECT_NOT_FOUND");
  }

  await prisma.project.delete({
    where: { id: projectId },
  });
};
