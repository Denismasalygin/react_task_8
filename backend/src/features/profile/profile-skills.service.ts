import { prisma } from "../../lib/prisma";

export const addProfileSkill = async (
  userId: string,
  data: {
    name: string;
    categoryId: string;
    mastery?: string;
  },
) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  await prisma.profileSkill.create({
    data: {
      name: data.name,
      categoryId: data.categoryId,
      mastery: data.mastery ?? "Novice",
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

export const updateProfileSkill = async (
  userId: string,
  skillId: string,
  data: {
    name?: string;
    categoryId?: string;
    mastery?: string;
  },
) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  const skill = await prisma.profileSkill.findFirst({
    where: {
      id: skillId,
      profile_id: profile.id,
    },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }

  await prisma.profileSkill.update({
    where: { id: skillId },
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

export const deleteProfileSkill = async (userId: string, skillId: string) => {
  const profile = await prisma.profile.findUnique({
    where: { user_id: userId },
    select: { id: true },
  });

  if (!profile) {
    throw new Error("PROFILE_NOT_FOUND");
  }

  const skill = await prisma.profileSkill.findFirst({
    where: {
      id: skillId,
      profile_id: profile.id,
    },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }

  await prisma.profileSkill.delete({
    where: { id: skillId },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: {
      skills: true,
      languages: true,
    },
  });
};
