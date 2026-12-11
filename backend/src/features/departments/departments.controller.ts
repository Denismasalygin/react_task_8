import type { Request, Response } from "express";
import {
  createDepartment,
  deleteDepartment,
  getDepartments,
  updateDepartment,
} from "./departments.service";

export const getDepartmentsController = async (_req: Request, res: Response) => {
  try {
    const departments = await getDepartments();
    res.status(200).json({ departments });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createDepartmentController = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Department name is required" });
      return;
    }

    const department = await createDepartment(name.trim());
    res.status(201).json({ department });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Department already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateDepartmentController = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Department name is required" });
      return;
    }

    const department = await updateDepartment(id, name.trim());
    res.status(200).json({ department });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Department not found" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Department already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteDepartmentController = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    await deleteDepartment(id);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Department not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
