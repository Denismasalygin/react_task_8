import { cvOwnerSelect } from "./cvs.service";
import { projectsWithEnvironment } from "../projects/environment";
import type { UpdateCvProjectData } from "./cv-projects.service.type";
import { prisma } from "../../lib/prisma";

export const addCvProject = async (userId: string, cvId: string, projectId: string) => {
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

  const project = await prisma.project.findUnique({
    where: { id: projectId },
  });

  if (!project) {
    throw new Error("PROJECT_NOT_FOUND");
  }

  await prisma.cvProject.create({
    data: {
      name: project.name,
      internal_name: project.internal_name,
      description: project.description,
      responsibilities: "",
      domain: project.domain,
      start_date: project.start_date,
      end_date: project.end_date,
      cv_id: cv.id,
      project_id: project.id,
    },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      user: { select: cvOwnerSelect },
      skills: true,
      languages: { include: { language: true } },
      projects: projectsWithEnvironment,
    },
  });
};

export const updateCvProject = async (
  userId: string,
  cvId: string,
  cvProjectId: string,
  data: UpdateCvProjectData,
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

  const project = await prisma.cvProject.findFirst({
    where: {
      id: cvProjectId,
      cv_id: cv.id,
    },
  });

  if (!project) {
    throw new Error("CV_PROJECT_NOT_FOUND");
  }

  await prisma.cvProject.update({
    where: { id: cvProjectId },
    data,
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      user: { select: cvOwnerSelect },
      skills: true,
      languages: { include: { language: true } },
      projects: projectsWithEnvironment,
    },
  });
};

export const deleteCvProject = async (userId: string, cvId: string, cvProjectId: string) => {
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

  const project = await prisma.cvProject.findFirst({
    where: {
      id: cvProjectId,
      cv_id: cv.id,
    },
  });

  if (!project) {
    throw new Error("CV_PROJECT_NOT_FOUND");
  }

  await prisma.cvProject.delete({
    where: { id: cvProjectId },
  });

  return prisma.cv.findUnique({
    where: { id: cv.id },
    include: {
      user: { select: cvOwnerSelect },
      skills: true,
      languages: { include: { language: true } },
      projects: projectsWithEnvironment,
    },
  });
};
