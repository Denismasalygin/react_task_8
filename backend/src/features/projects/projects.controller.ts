import { z } from "zod";
import type { Request, Response } from "express";
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject,
} from "./projects.service";

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const getProjectsController = async (req: Request, res: Response) => {
  try {
    const search = typeof req.query.search === "string" ? req.query.search : undefined;

    const projects = await getProjects(search);

    res.status(200).json({ projects });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getProjectByIdController = async (req: Request, res: Response) => {
  try {
    const projectId = getParamId(req.params.projectId);
    const project = await getProjectById(projectId);

    if (!project) {
      res.status(404).json({ message: "Project not found" });
      return;
    }

    res.status(200).json({ project });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const requiredText = z.string().trim().min(1);
const date = z.union([z.iso.date(), z.iso.datetime({ offset: true })]);
const projectSchema = z
  .object({
    name: requiredText,
    domain: requiredText,
    description: requiredText,
    start_date: date,
    end_date: date.nullish(),
    skillIds: z.array(requiredText).optional(),
  })
  .strict();

function projectError(res: Response, error: unknown) {
  if (error instanceof Error) {
    if (error.message === "PROJECT_NOT_FOUND")
      return res.status(404).json({ message: "Project not found" });
    if (["INVALID_PERIOD", "INVALID_SKILL"].includes(error.message))
      return res.status(400).json({ message: error.message });
  }
  console.error(error);
  return res.status(500).json({ message: "Internal server error" });
}

export const createProjectController = async (req: Request, res: Response) => {
  const parsed = projectSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid project data" });
  try {
    return res.status(201).json({ project: await createProject(parsed.data) });
  } catch (error) {
    return projectError(res, error);
  }
};

export const updateProjectController = async (req: Request, res: Response) => {
  const parsed = projectSchema.partial().safeParse(req.body);
  if (!parsed.success || !Object.keys(parsed.data).length)
    return res.status(400).json({ message: "Invalid project data" });
  try {
    return res.json({
      project: await updateProject(getParamId(req.params.projectId), parsed.data),
    });
  } catch (error) {
    return projectError(res, error);
  }
};

export const deleteProjectController = async (req: Request, res: Response) => {
  try {
    const projectId = getParamId(req.params.projectId);

    await deleteProject(projectId);

    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    if (error instanceof Error && error.message === "PROJECT_NOT_FOUND") {
      res.status(404).json({ message: "Project not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
