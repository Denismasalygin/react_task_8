import { professionalSkills } from "../../../../shared/experience";
import { prisma } from "../../lib/prisma";
import { projectsWithEnvironment } from "../projects/environment";

export const getCvPreview = async (cvId: string) => {
  const cv = await prisma.cv.findFirst({
    where: {
      id: cvId,
    },
    include: {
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
      projects: projectsWithEnvironment,
      user: {
        select: {
          email: true,
          position: { select: { name: true } },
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

  const categoryIds = [...new Set(cv.skills.map(({ skill }) => skill.category_id))];

  const categories = await prisma.skillCategory.findMany({
    where: {
      id: {
        in: categoryIds,
      },
    },
    select: {
      id: true,
      name: true,
    },
  });

  const categoryNames = new Map(categories.map(({ id, name }) => [id, name]));

  const groups = categoryIds.map((id) => ({
    id,
    title: categoryNames.get(id) ?? id,
    skills: cv.skills
      .filter(({ skill }) => skill.category_id === id)
      .map(({ skill }) => ({
        name: skill.name,
      })),
  }));

  const periods = cv.projects.map((item) => ({
    startDate: item.start_date,
    endDate: item.end_date,
    project: item.project,
  }));

  return {
    ...cv,
    user: {
      ...cv.user,
      profile: cv.user.profile
        ? {
            ...cv.user.profile,
            full_name: `${cv.user.profile.first_name} ${cv.user.profile.last_name}`.trim(),
          }
        : null,
    },
    professionalSkills: professionalSkills(groups, periods),
  };
};
