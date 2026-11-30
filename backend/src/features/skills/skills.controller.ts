import type { Request, Response } from "express";
import {
  createSkill,
  deleteSkill,
  getSkillCategories,
  getSkills,
  updateSkill,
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
