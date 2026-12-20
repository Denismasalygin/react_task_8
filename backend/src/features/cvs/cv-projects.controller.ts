import type { Request, Response } from "express";
import { addCvProject, deleteCvProject, updateCvProject } from "./cv-projects.service";

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const addCvProjectController = async (req: Request, res: Response) => {
  try {
    if (
      req.body &&
      typeof req.body === "object" &&
      ("environment" in req.body || "skillIds" in req.body)
    ) {
      res.status(400).json({ message: "Project environment is read-only" });
      return;
    }
    const cvId = getParamId(req.params.cvId);
    const { projectId } = req.body;

    if (typeof projectId !== "string" || !projectId.trim()) {
      res.status(400).json({ message: "Project ID is required" });
      return;
    }

    const cv = await addCvProject(res.locals.cvOwnerId, cvId, projectId);

    res.status(201).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    if (error instanceof Error && error.message === "PROJECT_NOT_FOUND") {
      res.status(404).json({ message: "Project not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateCvProjectController = async (req: Request, res: Response) => {
  try {
    if (
      req.body &&
      typeof req.body === "object" &&
      ("environment" in req.body || "skillIds" in req.body)
    ) {
      res.status(400).json({ message: "Project environment is read-only" });
      return;
    }
    const cvId = getParamId(req.params.cvId);
    const cvProjectId = getParamId(req.params.cvProjectId);

    const { name, internal_name, description, responsibilities, domain, start_date, end_date } =
      req.body;

    const fields = {
      name,
      internal_name,
      description,
      responsibilities,
      domain,
      start_date,
      end_date,
    };

    if (Object.values(fields).every((value) => value === undefined)) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    const requiredStringFields = [name, internal_name, description, domain, start_date];

    if (
      requiredStringFields.some(
        (value) => value !== undefined && (typeof value !== "string" || !value.trim()),
      ) ||
      (responsibilities !== undefined && typeof responsibilities !== "string") ||
      (end_date !== undefined && end_date !== null && typeof end_date !== "string")
    ) {
      res.status(400).json({ message: "Invalid project data" });
      return;
    }

    const cv = await updateCvProject(res.locals.cvOwnerId, cvId, cvProjectId, {
      ...(name !== undefined && { name: name.trim() }),
      ...(internal_name !== undefined && { internal_name: internal_name.trim() }),
      ...(description !== undefined && { description: description.trim() }),
      ...(responsibilities !== undefined && { responsibilities }),
      ...(domain !== undefined && { domain: domain.trim() }),
      ...(start_date !== undefined && { start_date: start_date.trim() }),
      ...(end_date !== undefined && { end_date }),
    });

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    if (error instanceof Error && error.message === "CV_PROJECT_NOT_FOUND") {
      res.status(404).json({ message: "CV project not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteCvProjectController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const cvProjectId = getParamId(req.params.cvProjectId);

    const cv = await deleteCvProject(res.locals.cvOwnerId, cvId, cvProjectId);

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    if (error instanceof Error && error.message === "CV_PROJECT_NOT_FOUND") {
      res.status(404).json({ message: "CV project not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
