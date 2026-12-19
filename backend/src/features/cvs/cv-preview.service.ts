import { professionalSkills } from "../../../../shared/experience";
import { projectsWithEnvironment } from "../projects/environment";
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
      projects: projectsWithEnvironment,
      user: {
        select: {
          email: true,
          profile: {
            select: {
              first_name: true,
              last_name: true,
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

  const ids = [...new Set(cv.skills.map((skill) => skill.categoryId))];
  const categories = await prisma.skillCategory.findMany({
    where: { id: { in: ids } },
    select: { id: true, name: true },
  });
  const titles = new Map(categories.map((item) => [item.id, item.name]));
  const groups = ids.map((id) => ({
    id,
    title: titles.get(id) ?? id,
    skills: cv.skills.filter((skill) => skill.categoryId === id),
  }));
  const periods = cv.projects.map((item) => ({
    startDate: item.start_date,
    endDate: item.end_date,
    project: item.project,
  }));
  return { ...cv, professionalSkills: professionalSkills(groups, periods) };
};
