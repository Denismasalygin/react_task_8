import type {
  UpdateSkillData,
  UpdateSkillCategoryData,
  CreateSkillCategoryData,
} from "./skills.service.type";
import { prisma } from "../../lib/prisma";

export const getSkills = async () => {
  return prisma.skill.findMany({
    include: {
      category: true,
    },
    orderBy: {
      name: "asc",
    },
  });
};

export const getSkillCategories = async () => {
  return prisma.skillCategory.findMany({
    include: {
      children: true,
      _count: {
        select: {
          skills: true,
        },
      },
    },
    orderBy: {
      order: "asc",
    },
  });
};

export const createSkillCategory = async (data: CreateSkillCategoryData) => {
  return prisma.skillCategory.create({
    data,
    include: {
      children: true,
      _count: {
        select: {
          skills: true,
        },
      },
    },
  });
};

export const updateSkillCategory = async (id: string, data: UpdateSkillCategoryData) => {
  return prisma.skillCategory.update({
    where: { id },
    data,
    include: {
      children: true,
      _count: {
        select: {
          skills: true,
        },
      },
    },
  });
};

export const deleteSkillCategory = async (id: string) => {
  return prisma.$transaction(async (transaction) => {
    await transaction.skillCategory.deleteMany({
      where: {
        parent_id: id,
      },
    });

    return transaction.skillCategory.delete({
      where: { id },
    });
  });
};

export const createSkill = async (name: string, category_id: string) => {
  return prisma.skill.create({
    data: {
      name,
      category_id,
    },
    include: {
      category: true,
    },
  });
};

export const updateSkill = async (id: string, data: UpdateSkillData) => {
  return prisma.skill.update({
    where: { id },
    data,
    include: {
      category: true,
    },
  });
};

export const deleteSkill = async (id: string) => {
  return prisma.skill.delete({
    where: { id },
  });
};
