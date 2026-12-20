import { prisma } from "../../lib/prisma";
import type { AddProfileSkillData, UpdateProfileSkillData } from "./profile-skills.service.types";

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

const requireSkill = async (skillId: string) => {
  const skill = await prisma.skill.findUnique({
    where: { id: skillId },
    select: { id: true },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }
};

const requireProfileSkill = async (profileId: string, profileSkillId: string) => {
  const skill = await prisma.profileSkill.findFirst({
    where: {
      id: profileSkillId,
      profile_id: profileId,
    },
    select: { id: true },
  });

  if (!skill) {
    throw new Error("SKILL_NOT_FOUND");
  }
};

const readProfile = (profileId: string) =>
  prisma.profile.findUnique({
    where: { id: profileId },
    include: profileInclude,
  });

export const addProfileSkill = async (userId: string, data: AddProfileSkillData) => {
  const profileId = await findProfileId(userId);

  await requireSkill(data.skillId);

  await prisma.profileSkill.create({
    data: {
      skill_id: data.skillId,
      mastery: data.mastery ?? "Novice",
      profile_id: profileId,
    },
  });

  return readProfile(profileId);
};

export const updateProfileSkill = async (
  userId: string,
  profileSkillId: string,
  data: UpdateProfileSkillData,
) => {
  const profileId = await findProfileId(userId);

  await requireProfileSkill(profileId, profileSkillId);

  if (data.skillId !== undefined) {
    await requireSkill(data.skillId);
  }

  await prisma.profileSkill.update({
    where: { id: profileSkillId, profile_id: profileId },
    data: {
      ...(data.skillId !== undefined && {
        skill: { connect: { id: data.skillId } },
      }),
      ...(data.mastery !== undefined && {
        mastery: data.mastery,
      }),
    },
  });

  return readProfile(profileId);
};

export const deleteProfileSkill = async (userId: string, profileSkillId: string) => {
  const profileId = await findProfileId(userId);

  await requireProfileSkill(profileId, profileSkillId);

  await prisma.profileSkill.delete({
    where: { id: profileSkillId, profile_id: profileId },
  });

  return readProfile(profileId);
};
