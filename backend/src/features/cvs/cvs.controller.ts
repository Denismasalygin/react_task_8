import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { USER_ROLE } from "../../constants/user-roles";

import {
  allowedCvSortFields,
  createCv,
  deleteCv,
  getCvById,
  getCvs,
  updateCv,
} from "./cvs.service";
import type { CvSortField, CvSortOrder } from "./cvs.service.type";

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

const isCvSortField = (value: unknown): value is CvSortField =>
  typeof value === "string" && allowedCvSortFields.some((field) => field === value);

const isCvSortOrder = (value: unknown): value is CvSortOrder => value === "asc" || value === "desc";

export const getCvsController = async (req: Request, res: Response) => {
  try {
    const { search, sortBy, order, userId } = req.query;

    const isValidSearch = search === undefined || typeof search === "string";

    const isValidSortBy = sortBy === undefined || isCvSortField(sortBy);

    const isValidOrder = order === undefined || isCvSortOrder(order);

    const isValidUserId =
      userId === undefined || (typeof userId === "string" && Boolean(userId.trim()));

    if (!isValidSearch || !isValidSortBy || !isValidOrder || !isValidUserId) {
      res.status(400).json({ message: "Invalid query parameters" });
      return;
    }

    const cvs = await getCvs(typeof userId === "string" ? userId : undefined, {
      search: typeof search === "string" ? search.trim() || undefined : undefined,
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
    const cv = await getCvById(cvId);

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

    if (!req.userId) {
      res.status(401).json({ message: "User is not authenticated" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { role: true },
    });

    if (!user) {
      res.status(401).json({ message: "User not found" });
      return;
    }

    if (
      user.role === USER_ROLE.Admin ||
      req.body.userId !== undefined ||
      req.body.user_id !== undefined
    ) {
      res.status(403).json({ message: "Only employees can create their own CV" });
      return;
    }

    const cv = await createCv(req.userId, {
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

    const cv = await updateCv(res.locals.cvOwnerId, cvId, {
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

    await deleteCv(res.locals.cvOwnerId, cvId);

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
