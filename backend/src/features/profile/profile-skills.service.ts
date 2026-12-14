import { prisma } from "../../lib/prisma";

export const addProfileSkill = async (
  userId: string,
  data: {
    skillId: string;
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
      skill_id: data.skillId,
      mastery: data.mastery ?? "Novice",
      profile_id: profile.id,
    },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: {
      skills: {
        include: { skill: true },
      },
      languages: {
        include: { language: true },
      },
    },
  });
};

export const updateProfileSkill = async (
  userId: string,
  skillId: string,
  data: {
    skillId?: string;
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
    data: {
      ...(data.skillId !== undefined && {
        skill: { connect: { id: data.skillId } },
      }),
      ...(data.mastery !== undefined && { mastery: data.mastery }),
    },
  });

  return prisma.profile.findUnique({
    where: { id: profile.id },
    include: {
      skills: {
        include: { skill: true },
      },
      languages: {
        include: { language: true },
      },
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
      skills: {
        include: { skill: true },
      },
      languages: {
        include: { language: true },
      },
    },
  });
};
