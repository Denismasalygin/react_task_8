import { prisma } from "../../lib/prisma";

export const getCvPreview = async (userId: string, cvId: string) => {
  const cv = await prisma.cv.findFirst({
    where: {
      id: cvId,
      user_id: userId,
    },
    include: {
      skills: true,
      languages: true,
      projects: true,
      user: {
        select: {
          email: true,
          profile: {
            select: {
              first_name: true,
              last_name: true,
              full_name: true,
              avatar: true,
            },
          },
        },
      },
    },
  });

  if (!cv) {
    throw new Error("CV_NOT_FOUND");
  }

  return cv;
};
