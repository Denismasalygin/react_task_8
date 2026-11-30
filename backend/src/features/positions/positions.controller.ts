import type { Request, Response } from "express";
import { createPosition, deletePosition, getPositions, updatePosition } from "./positions.service";

export const getPositionsController = async (_req: Request, res: Response) => {
  try {
    const positions = await getPositions();
    res.status(200).json({ positions });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createPositionController = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Position name is required" });
      return;
    }

    const position = await createPosition(name.trim());
    res.status(201).json({ position });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Position already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updatePositionController = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Position name is required" });
      return;
    }

    const position = await updatePosition(id, name.trim());
    res.status(200).json({ position });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Position not found" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Position already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deletePositionController = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    await deletePosition(id);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Position not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
