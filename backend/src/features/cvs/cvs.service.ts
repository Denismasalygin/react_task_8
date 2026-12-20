import { projectsWithEnvironment } from "../projects/environment";
import type { UpdateCvData, CreateCvData, GetCvsParams } from "./cvs.service.type";
import { prisma } from "../../lib/prisma";

export const allowedCvSortFields = ["name", "created_at"] as const;

export const cvOwnerSelect = {
  email: true,
  profile: { select: { first_name: true, last_name: true } },
  position: { select: { name: true } },
} as const;

const cvInclude = {
  user: { select: cvOwnerSelect },
  skills: {
    include: {
      skill: {
        include: {
          category: true,
        },
      },
    },
  },
  languages: { include: { language: true } },
  projects: projectsWithEnvironment,
};

export const getCvs = async (userId: string | undefined, params: GetCvsParams) => {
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

export const getCvById = async (cvId: string) => {
  return prisma.cv.findUnique({
    where: {
      id: cvId,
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
