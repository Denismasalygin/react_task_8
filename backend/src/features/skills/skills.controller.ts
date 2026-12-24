import type { Request, Response } from "express";
import {
  createSkill,
  createSkillCategory,
  deleteSkill,
  deleteSkillCategory,
  getSkillCategories,
  getSkills,
  updateSkill,
  updateSkillCategory,
} from "./skills.service";

export const getSkillsController = async (_req: Request, res: Response) => {
  try {
    const skills = await getSkills();
    res.status(200).json({ skills });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getSkillCategoriesController = async (_req: Request, res: Response) => {
  try {
    const categories = await getSkillCategories();
    res.status(200).json({ categories });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createSkillCategoryController = async (req: Request, res: Response) => {
  try {
    const { name, order, parent_id } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Category name is required" });
      return;
    }

    if (order !== undefined && (!Number.isInteger(order) || order < 0)) {
      res.status(400).json({ message: "Invalid category order" });
      return;
    }

    if (
      parent_id !== undefined &&
      parent_id !== null &&
      (typeof parent_id !== "string" || !parent_id.trim())
    ) {
      res.status(400).json({ message: "Invalid parent category" });
      return;
    }

    const category = await createSkillCategory({
      name: name.trim(),
      ...(order !== undefined && { order }),
      ...(parent_id !== undefined && { parent_id }),
    });

    res.status(201).json({ category });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Category already exists" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2003") {
      res.status(400).json({ message: "Invalid parent category" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateSkillCategoryController = async (req: Request, res: Response) => {
  try {
    const { name, order, parent_id } = req.body;
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      res.status(400).json({ message: "Invalid category name" });
      return;
    }

    if (order !== undefined && (!Number.isInteger(order) || order < 0)) {
      res.status(400).json({ message: "Invalid category order" });
      return;
    }

    if (
      parent_id !== undefined &&
      parent_id !== null &&
      (typeof parent_id !== "string" || !parent_id.trim())
    ) {
      res.status(400).json({ message: "Invalid parent category" });
      return;
    }

    if (name === undefined && order === undefined && parent_id === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (parent_id === id) {
      res.status(400).json({ message: "Category cannot be its own parent" });
      return;
    }

    const category = await updateSkillCategory(id, {
      ...(name !== undefined && { name: name.trim() }),
      ...(order !== undefined && { order }),
      ...(parent_id !== undefined && { parent_id }),
    });

    res.status(200).json({ category });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2003") {
      res.status(400).json({ message: "Invalid parent category" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteSkillCategoryController = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    await deleteSkillCategory(id);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2003") {
      res.status(409).json({
        message: "Cannot delete category while it is used by skills",
      });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createSkillController = async (req: Request, res: Response) => {
  try {
    const { name, category_id } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof category_id !== "string" ||
      !category_id.trim()
    ) {
      res.status(400).json({
        message: "Skill name and category are required",
      });
      return;
    }

    const skill = await createSkill(name.trim(), category_id);
    res.status(201).json({ skill });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2003") {
      res.status(400).json({ message: "Invalid category" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateSkillController = async (req: Request, res: Response) => {
  try {
    const { name, category_id } = req.body;
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      res.status(400).json({ message: "Invalid skill name" });
      return;
    }

    if (category_id !== undefined && (typeof category_id !== "string" || !category_id.trim())) {
      res.status(400).json({ message: "Invalid category" });
      return;
    }

    if (name === undefined && category_id === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    const skill = await updateSkill(id, {
      ...(name !== undefined && { name: name.trim() }),
      ...(category_id !== undefined && { category_id }),
    });

    res.status(200).json({ skill });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Skill not found" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2003") {
      res.status(400).json({ message: "Invalid category" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteSkillController = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    await deleteSkill(id);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Skill not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
