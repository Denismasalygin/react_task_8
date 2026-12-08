import { prisma } from "../../lib/prisma";

export const addCvSkill = async (
  userId: string,
  cvId: string,
  data: {
    name: string;
    categoryId: string;
    mastery?: string;
  },
) => {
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

  await prisma.cvSkill.create({
    data: {
      name: data.name,
      categoryId: data.categoryId,
      mastery: data.mastery,
      cv_id: cv.id,
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};

export const updateCvSkill = async (
  userId: string,
  cvId: string,
  skillId: string,
  data: {
    name?: string;
    categoryId?: string;
    mastery?: string | null;
  },
) => {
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

  const skill = await prisma.cvSkill.findFirst({
    where: {
      id: skillId,
      cv_id: cv.id,
    },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }

  await prisma.cvSkill.update({
    where: { id: skillId },
    data,
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};

export const deleteCvSkill = async (userId: string, cvId: string, skillId: string) => {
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

  const skill = await prisma.cvSkill.findFirst({
    where: {
      id: skillId,
      cv_id: cv.id,
    },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }

  await prisma.cvSkill.delete({
    where: { id: skillId },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};
