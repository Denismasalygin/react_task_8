import { projectsWithEnvironment } from "../projects/environment";
import type { UpdateCvData, CreateCvData } from "./cvs.service.type";
import type { GetCvsParams } from "./cvs.service.type";
import { prisma } from "../../lib/prisma";

export const allowedCvSortFields = ["name", "created_at"] as const;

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
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
  });
};

export const getCvById = async (userId: string, cvId: string) => {
  return prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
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
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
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
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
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
