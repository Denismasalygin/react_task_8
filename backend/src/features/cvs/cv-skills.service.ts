import { cvOwnerSelect } from "./cvs.service";
import type { UpdateCvSkillData, AddCvSkillData } from "./cv-skills.service.type";
import { prisma } from "../../lib/prisma";
import { projectsWithEnvironment } from "../projects/environment";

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
  languages: {
    include: {
      language: true,
    },
  },
  projects: projectsWithEnvironment,
};

export const addCvSkill = async (userId: string, cvId: string, data: AddCvSkillData) => {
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
  data: UpdateCvSkillData,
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
