import { projectsWithEnvironment } from "../projects/environment";
import type { UpdateCvLanguageData, AddCvLanguageData } from "./cv-languages.service.type";
import { prisma } from "../../lib/prisma";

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
      name: data.name,
      proficiency: data.proficiency,
      cv_id: cv.id,
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
  });
};

export const updateCvLanguage = async (
  userId: string,
  cvId: string,
  languageId: string,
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
      id: languageId,
      cv_id: cv.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.cvLanguage.update({
    where: { id: languageId },
    data,
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
  });
};

export const deleteCvLanguage = async (userId: string, cvId: string, languageId: string) => {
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
      id: languageId,
      cv_id: cv.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.cvLanguage.delete({
    where: { id: languageId },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      skills: true,
      languages: true,
      projects: projectsWithEnvironment,
    },
  });
};
