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

export const createProjectController = async (req: Request, res: Response) => {
  try {
    const { name, internal_name, domain, start_date, end_date, description } = req.body;

    if (
      [name, internal_name, domain, start_date, description].some(
        (value) => typeof value !== "string" || !value.trim(),
      ) ||
      (end_date !== undefined && end_date !== null && typeof end_date !== "string")
    ) {
      res.status(400).json({ message: "Invalid project data" });
      return;
    }

    const project = await createProject({
      name: name.trim(),
      internal_name: internal_name.trim(),
      domain: domain.trim(),
      start_date: start_date.trim(),
      end_date,
      description: description.trim(),
    });

    res.status(201).json({ project });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProjectController = async (req: Request, res: Response) => {
  try {
    const projectId = getParamId(req.params.projectId);
    const { name, internal_name, domain, start_date, end_date, description } = req.body;

    const fields = {
      name,
      internal_name,
      domain,
      start_date,
      end_date,
      description,
    };

    if (Object.values(fields).every((value) => value === undefined)) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    const requiredFields = [name, internal_name, domain, start_date, description];

    if (
      requiredFields.some(
        (value) => value !== undefined && (typeof value !== "string" || !value.trim()),
      ) ||
      (end_date !== undefined && end_date !== null && typeof end_date !== "string")
    ) {
      res.status(400).json({ message: "Invalid project data" });
      return;
    }

    const project = await updateProject(projectId, {
      ...(name !== undefined && { name: name.trim() }),
      ...(internal_name !== undefined && {
        internal_name: internal_name.trim(),
      }),
      ...(domain !== undefined && { domain: domain.trim() }),
      ...(start_date !== undefined && {
        start_date: start_date.trim(),
      }),
      ...(end_date !== undefined && { end_date }),
      ...(description !== undefined && {
        description: description.trim(),
      }),
    });

    res.status(200).json({ project });
  } catch (error) {
    if (error instanceof Error && error.message === "PROJECT_NOT_FOUND") {
      res.status(404).json({ message: "Project not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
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
