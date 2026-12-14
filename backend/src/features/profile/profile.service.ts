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
    avatar?: string | null;
    department_id?: string | null;
    position_id?: string | null;
  },
) => {
  return prisma.$transaction(async (transaction) => {
    const { department_id, position_id, ...profileData } = data;

    await transaction.profile.update({
      where: {
        user_id: userId,
      },
      data: profileData,
    });

    const userData = {
      ...(department_id !== undefined && {
        department: department_id ? { connect: { id: department_id } } : { disconnect: true },
      }),
      ...(position_id !== undefined && {
        position: position_id ? { connect: { id: position_id } } : { disconnect: true },
      }),
    };

    if (Object.keys(userData).length > 0) {
      await transaction.user.update({
        where: {
          id: userId,
        },
        data: userData,
      });
    }

    return transaction.profile.findUniqueOrThrow({
      where: {
        user_id: userId,
      },
      include: {
        skills: true,
        languages: true,
        user: {
          include: {
            department: true,
            position: true,
          },
        },
      },
    });
  });
};
