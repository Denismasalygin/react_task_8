import { projectsWithEnvironment } from "../projects/environment";
import type { UpdateCvData, CreateCvData, GetCvsParams } from "./cvs.service.type";
import { prisma } from "../../lib/prisma";

export const allowedCvSortFields = ["name", "created_at"] as const;

const cvInclude = {
  skills: {
    include: {
      skill: {
        include: {
          category: true,
        },
      },
    },
  },
  languages: true,
  projects: projectsWithEnvironment,
};

export const getCvs = async (userId: string, params: GetCvsParams) => {
  const { search, sortBy = "created_at", order = "desc" } = params;

  return prisma.cv.findMany({
    where: {
      user_id: userId,
      ...(search && {
        OR: [{ name: { contains: search } }, { description: { contains: search } }],
      }),
    },
    orderBy: {
      [sortBy]: order,
    },
    include: cvInclude,
  });
};

export const getCvById = async (userId: string, cvId: string) => {
  return prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    include: cvInclude,
  });
};

export const createCv = async (userId: string, data: CreateCvData) => {
  return prisma.cv.create({
    data: {
      name: data.name,
      education: data.education,
      description: data.description,
      user_id: userId,
    },
    include: cvInclude,
  });
};

export const updateCv = async (userId: string, cvId: string, data: UpdateCvData) => {
  const cv = await prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    select: { id: true },
  });

  if (!cv) {
    throw new Error("CV_NOT_FOUND");
  }

  return prisma.cv.update({
    where: { id: cvId },
    data,
    include: cvInclude,
  });
};

export const deleteCv = async (userId: string, cvId: string) => {
  const cv = await prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    select: { id: true },
  });

  if (!cv) {
    throw new Error("CV_NOT_FOUND");
  }

  await prisma.cv.delete({
    where: { id: cvId },
  });
};
