import { prisma } from "../../lib/prisma";

export const getPositions = async () => {
  return prisma.position.findMany({
    orderBy: {
      name: "asc",
    },
    include: {
      _count: {
        select: {
          users: true,
        },
      },
    },
  });
};

export const createPosition = async (name: string) => {
  return prisma.position.create({
    data: { name },
  });
};

export const updatePosition = async (id: string, name: string) => {
  return prisma.position.update({
    where: { id },
    data: { name },
  });
};

export const deletePosition = async (id: string) => {
  return prisma.position.delete({
    where: { id },
  });
};
