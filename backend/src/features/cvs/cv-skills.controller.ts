import type { Request, Response } from "express";
import { addCvSkill, deleteCvSkill, updateCvSkill } from "./cv-skills.service";

const masteryLevels = ["Novice", "Advanced", "Competent", "Expert", "Master"];

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const addCvSkillController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const { name, categoryId, mastery } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof categoryId !== "string" ||
      !categoryId.trim()
    ) {
      res.status(400).json({
        message: "Skill name and category are required",
      });
      return;
    }

    if (mastery !== undefined && mastery !== null && !masteryLevels.includes(mastery)) {
      res.status(400).json({ message: "Invalid mastery level" });
      return;
    }

    const cv = await addCvSkill(req.userId!, cvId, {
      name: name.trim(),
      categoryId,
      mastery,
    });

    res.status(201).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateCvSkillController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const skillId = getParamId(req.params.skillId);
    const { name, categoryId, mastery } = req.body;

    if (name === undefined && categoryId === undefined && mastery === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      res.status(400).json({ message: "Invalid skill name" });
      return;
    }

    if (categoryId !== undefined && (typeof categoryId !== "string" || !categoryId.trim())) {
      res.status(400).json({ message: "Invalid category" });
      return;
    }

    if (mastery !== undefined && mastery !== null && !masteryLevels.includes(mastery)) {
      res.status(400).json({ message: "Invalid mastery level" });
      return;
    }

    if (mastery !== undefined && mastery !== null && typeof mastery !== "string") {
      res.status(400).json({ message: "Invalid mastery level" });
      return;
    }

    const cv = await updateCvSkill(req.userId!, cvId, skillId, {
      ...(name !== undefined && { name: name.trim() }),
      ...(categoryId !== undefined && { categoryId }),
      ...(mastery !== undefined && { mastery }),
    });

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    if (error instanceof Error && error.message === "SKILL_NOT_FOUND") {
      res.status(404).json({ message: "Skill not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteCvSkillController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const skillId = getParamId(req.params.skillId);

    const cv = await deleteCvSkill(req.userId!, cvId, skillId);

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    if (error instanceof Error && error.message === "SKILL_NOT_FOUND") {
      res.status(404).json({ message: "Skill not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
