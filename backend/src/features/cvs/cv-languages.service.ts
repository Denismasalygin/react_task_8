import { cvOwnerSelect } from "./cvs.service";
import type { UpdateCvLanguageData, AddCvLanguageData } from "./cv-languages.service.type";
import { prisma } from "../../lib/prisma";
import { projectsWithEnvironment } from "../projects/environment";

const cvInclude = {
  user: { select: cvOwnerSelect },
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
  projects: projectsWithEnvironment,
};

export const addCvLanguage = async (userId: string, cvId: string, data: AddCvLanguageData) => {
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

  await prisma.cvLanguage.create({
    data: {
      language_id: data.languageId,
      proficiency: data.proficiency,
      cv_id: cv.id,
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: cvInclude,
  });
};

export const updateCvLanguage = async (
  userId: string,
  cvId: string,
  cvLanguageId: string,
  data: UpdateCvLanguageData,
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

  const language = await prisma.cvLanguage.findFirst({
    where: {
      id: cvLanguageId,
      cv_id: cv.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.cvLanguage.update({
    where: { id: cvLanguageId },
    data: {
      ...(data.languageId !== undefined && {
        language: {
          connect: { id: data.languageId },
        },
      }),
      ...(data.proficiency !== undefined && {
        proficiency: data.proficiency,
      }),
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: cvInclude,
  });
};

export const deleteCvLanguage = async (userId: string, cvId: string, cvLanguageId: string) => {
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

  const language = await prisma.cvLanguage.findFirst({
    where: {
      id: cvLanguageId,
      cv_id: cv.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.cvLanguage.delete({
    where: { id: cvLanguageId },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: cvInclude,
  });
};
