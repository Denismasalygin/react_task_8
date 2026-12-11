import { prisma } from "../../lib/prisma";

const profileInclude = {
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
};

export const addProfileLanguage = async (
  userId: string,
  data: {
    languageId: string;
    proficiency?: string;
  },
) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  await prisma.profileLanguage.create({
    data: {
      language_id: data.languageId,
      proficiency: data.proficiency ?? "A1",
      profile_id: profile.id,
    },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: profileInclude,
  });
};

export const updateProfileLanguage = async (
  userId: string,
  profileLanguageId: string,
  data: {
    languageId?: string;
    proficiency?: string;
  },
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
      id: profileLanguageId,
      profile_id: profile.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.profileLanguage.update({
    where: { id: profileLanguageId },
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

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: profileInclude,
  });
};

export const deleteProfileLanguage = async (userId: string, profileLanguageId: string) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  const language = await prisma.profileLanguage.findFirst({
    where: {
      id: profileLanguageId,
      profile_id: profile.id,
    },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }

  await prisma.profileLanguage.delete({
    where: { id: profileLanguageId },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: profileInclude,
  });
};
