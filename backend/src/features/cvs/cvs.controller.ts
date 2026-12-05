import type { Request, Response } from "express";
import { createCv, deleteCv, getCvById, getCvs, updateCv } from "./cvs.service";

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const getCvsController = async (req: Request, res: Response) => {
  try {
    const search = typeof req.query.search === "string" ? req.query.search : undefined;

    const sortBy = typeof req.query.sortBy === "string" ? req.query.sortBy : undefined;

    const order = typeof req.query.order === "string" ? req.query.order : undefined;

    const cvs = await getCvs(req.userId!, {
      search,
      sortBy,
      order,
    });

    res.status(200).json({ cvs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getCvByIdController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const cv = await getCvById(req.userId!, cvId);

    if (!cv) {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    res.status(200).json({ cv });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createCvController = async (req: Request, res: Response) => {
  try {
    const { name, education, description } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "CV name is required" });
      return;
    }

    if (education !== undefined && education !== null && typeof education !== "string") {
      res.status(400).json({ message: "Invalid education" });
      return;
    }

    if (description !== undefined && description !== null && typeof description !== "string") {
      res.status(400).json({ message: "Invalid description" });
      return;
    }

    const cv = await createCv(req.userId!, {
      name: name.trim(),
      education,
      description,
    });

    res.status(201).json({ cv });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateCvController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const { name, education, description } = req.body;

    if (name === undefined && education === undefined && description === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      res.status(400).json({ message: "Invalid CV name" });
      return;
    }

    if (education !== undefined && education !== null && typeof education !== "string") {
      res.status(400).json({ message: "Invalid education" });
      return;
    }

    if (description !== undefined && description !== null && typeof description !== "string") {
      res.status(400).json({ message: "Invalid description" });
      return;
    }

    const cv = await updateCv(req.userId!, cvId, {
      ...(name !== undefined && { name: name.trim() }),
      ...(education !== undefined && { education }),
      ...(description !== undefined && { description }),
    });

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteCvController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);

    await deleteCv(req.userId!, cvId);

    res.status(200).json({ message: "CV deleted successfully" });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
