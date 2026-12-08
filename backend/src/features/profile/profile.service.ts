import { prisma } from "../../lib/prisma";

export const getProfileByUserId = async (userId: string) => {
  return prisma.profile.findUnique({
    where: {
      user_id: userId,
    },
    include: {
      skills: true,
      languages: true,
    },
  });
};

export const createProfile = async (
  userId: string,
  data: {
    first_name: string;
    last_name: string;
    full_name: string;
    avatar?: string | null;
  },
) => {
  return prisma.profile.create({
    data: {
      ...data,
      user: {
        connect: {
          id: userId,
        },
      },
    },
    include: {
      skills: true,
      languages: true,
    },
  });
};

export const updateProfile = async (
  userId: string,
  data: {
    first_name?: string;
    last_name?: string;
    full_name?: string;
    avatar?: string | null;
  },
) => {
  return prisma.profile.update({
    where: {
      user_id: userId,
    },
    data,
    include: {
      skills: true,
      languages: true,
    },
  });
};
