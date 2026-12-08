import { prisma } from "../../lib/prisma";

export const getDepartments = async () => {
  return prisma.department.findMany({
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

export const createDepartment = async (name: string) => {
  return prisma.department.create({
    data: { name },
  });
};

export const updateDepartment = async (id: string, name: string) => {
  return prisma.department.update({
    where: { id },
    data: { name },
  });
};

export const deleteDepartment = async (id: string) => {
  return prisma.department.delete({
    where: { id },
  });
};
