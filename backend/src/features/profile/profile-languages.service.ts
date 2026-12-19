import type {
  UpdateProfileLanguageData,
  AddProfileLanguageData,
} from "./profile-languages.service.type";
import { prisma } from "../../lib/prisma";

export const addProfileLanguage = async (userId: string, data: AddProfileLanguageData) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  await prisma.profileLanguage.create({
    data: {
      name: data.name,
      proficiency: data.proficiency ?? "A1",
      profile_id: profile.id,
    },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: {
      skills: true,
      languages: true,
    },
  });
};

export const updateProfileLanguage = async (
  userId: string,
  languageId: string,
  data: UpdateProfileLanguageData,
) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  const language = await prisma.profileLanguage.findFirst({
    where: {
      id: languageId,
      profile_id: profile.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.profileLanguage.update({
    where: { id: languageId },
    data,
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: {
      skills: true,
      languages: true,
    },
  });
};

export const deleteProfileLanguage = async (userId: string, languageId: string) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  const language = await prisma.profileLanguage.findFirst({
    where: {
      id: languageId,
      profile_id: profile.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.profileLanguage.delete({
    where: { id: languageId },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: {
      skills: true,
      languages: true,
    },
  });
};
