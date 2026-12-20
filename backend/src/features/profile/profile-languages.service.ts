import { prisma } from "../../lib/prisma";
import type {
  AddProfileLanguageData,
  UpdateProfileLanguageData,
} from "./profile-languages.service.types";

const profileInclude = {
  skills: { include: { skill: true } },
  languages: { include: { language: true } },
} as const;

const findProfileId = async (userId: string) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  return profile.id;
};

const readProfile = (profileId: string) =>
  prisma.profile.findUnique({
    where: { id: profileId },
    include: profileInclude,
  });

const requireProfileLanguage = async (profileId: string, profileLanguageId: string) => {
  const language = await prisma.profileLanguage.findFirst({
    where: { id: profileLanguageId, profile_id: profileId },
    select: { id: true },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }
};

const requireCatalogLanguage = async (languageId: string) => {
  const language = await prisma.language.findUnique({
    where: { id: languageId },
    select: { id: true },
  });

  if (!language) {
    throw new Error("LANGUAGE_NOT_FOUND");
  }
};

export const addProfileLanguage = async (userId: string, data: AddProfileLanguageData) => {
  const profileId = await findProfileId(userId);
  await requireCatalogLanguage(data.languageId);

  await prisma.profileLanguage.create({
    data: {
      language_id: data.languageId,
      proficiency: data.proficiency ?? "A1",
      profile_id: profileId,
    },
  });

  return readProfile(profileId);
};

export const updateProfileLanguage = async (
  userId: string,
  profileLanguageId: string,
  data: UpdateProfileLanguageData,
) => {
  const profileId = await findProfileId(userId);
  await requireProfileLanguage(profileId, profileLanguageId);

  if (data.languageId !== undefined) {
    await requireCatalogLanguage(data.languageId);
  }

  await prisma.profileLanguage.update({
    where: { id: profileLanguageId, profile_id: profileId },
    data: {
      ...(data.languageId !== undefined && {
        language: { connect: { id: data.languageId } },
      }),
      ...(data.proficiency !== undefined && { proficiency: data.proficiency }),
    },
  });

  return readProfile(profileId);
};

export const deleteProfileLanguage = async (userId: string, profileLanguageId: string) => {
  const profileId = await findProfileId(userId);
  await requireProfileLanguage(profileId, profileLanguageId);

  await prisma.profileLanguage.delete({
    where: { id: profileLanguageId, profile_id: profileId },
  });

  return readProfile(profileId);
};
