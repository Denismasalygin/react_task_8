import type { UpdateLanguageData, CreateLanguageData } from "./languages.service.type";
import { prisma } from "../../lib/prisma";

export const getLanguages = async () => {
  return prisma.language.findMany({
    orderBy: {
      name: "asc",
    },
  });
};

export const createLanguage = async (data: CreateLanguageData) => {
  return prisma.language.create({
    data,
  });
};

export const updateLanguage = async (id: string, data: UpdateLanguageData) => {
  return prisma.language.update({
    where: { id },
    data,
  });
};

export const deleteLanguage = async (id: string) => {
  return prisma.language.delete({
    where: { id },
  });
};
