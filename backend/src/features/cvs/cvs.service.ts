import { prisma } from "../../lib/prisma";

export const allowedCvSortFields = ["name", "created_at"] as const;

export type CvSortField = (typeof allowedCvSortFields)[number];
export type CvSortOrder = "asc" | "desc";

interface GetCvsParams {
  search?: string;
  sortBy?: CvSortField;
  order?: CvSortOrder;
}

export const getCvs = async (userId: string, params: GetCvsParams) => {
  const { search, sortBy = "created_at", order = "desc" } = params;

  return prisma.cv.findMany({
    where: {
      user_id: userId,
      ...(search && {
        OR: [{ name: { contains: search } }, { description: { contains: search } }],
      }),
    },
    orderBy: {
      [sortBy]: order,
    },
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};

export const getCvById = async (userId: string, cvId: string) => {
  return prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};

export const createCv = async (
  userId: string,
  data: {
    name: string;
    education?: string;
    description?: string;
  },
) => {
  return prisma.cv.create({
    data: {
      name: data.name,
      education: data.education,
      description: data.description,
      user_id: userId,
    },
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};

export const updateCv = async (
  userId: string,
  cvId: string,
  data: {
    name?: string;
    education?: string | null;
    description?: string | null;
  },
) => {
  const cv = await prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    select: { id: true },
  });

  if (!cv) {
    throw new Error("CV_NOT_FOUND");
  }

  return prisma.cv.update({
    where: { id: cvId },
    data,
    include: {
      skills: true,
      languages: true,
      projects: true,
    },
  });
};

export const deleteCv = async (userId: string, cvId: string) => {
  const cv = await prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    select: { id: true },
  });

  if (!cv) {
    throw new Error("CV_NOT_FOUND");
  }

  await prisma.cv.delete({
    where: { id: cvId },
  });
};
