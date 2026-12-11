import { prisma } from "../../lib/prisma";

const cvInclude = {
  skills: {
    include: {
      skill: true,
    },
  },
  languages: {
    include: {
      language: true,
    },
  },
  projects: true,
};

export const addCvSkill = async (
  userId: string,
  cvId: string,
  data: {
    skillId: string;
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

  await prisma.cvSkill.create({
    data: {
      skill_id: data.skillId,
      mastery: data.mastery,
      cv_id: cv.id,
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: cvInclude,
  });
};

export const updateCvSkill = async (
  userId: string,
  cvId: string,
  cvSkillId: string,
  data: {
    skillId?: string;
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
      id: cvSkillId,
      cv_id: cv.id,
    },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }

  await prisma.cvSkill.update({
    where: { id: cvSkillId },
    data: {
      ...(data.skillId !== undefined && {
        skill: {
          connect: { id: data.skillId },
        },
      }),
      ...(data.mastery !== undefined && {
        mastery: data.mastery,
      }),
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: cvInclude,
  });
};

export const deleteCvSkill = async (userId: string, cvId: string, cvSkillId: string) => {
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
      id: cvSkillId,
      cv_id: cv.id,
    },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }

  await prisma.cvSkill.delete({
    where: { id: cvSkillId },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: cvInclude,
  });
};
