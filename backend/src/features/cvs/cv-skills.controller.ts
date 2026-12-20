import { Prisma } from "@prisma/client";
import type { Request, Response } from "express";
import { addCvSkill, deleteCvSkill, updateCvSkill } from "./cv-skills.service";

const masteryLevels = ["Novice", "Advanced", "Competent", "Expert", "Master"];

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const addCvSkillController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const { skillId, mastery } = req.body;

    if (typeof skillId !== "string" || !skillId.trim()) {
      res.status(400).json({ message: "Skill is required" });
      return;
    }

    if (
      mastery !== undefined &&
      mastery !== null &&
      (typeof mastery !== "string" || !masteryLevels.includes(mastery))
    ) {
      res.status(400).json({ message: "Invalid mastery level" });
      return;
    }

    const cv = await addCvSkill(res.locals.cvOwnerId, cvId, {
      skillId: skillId.trim(),
      mastery,
    });

    res.status(201).json({ cv });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ message: "Skill is already assigned to this CV" });
      return;
    }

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

export const updateCvSkillController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const cvSkillId = getParamId(req.params.skillId);
    const { skillId, mastery } = req.body;

    if (skillId === undefined && mastery === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (skillId !== undefined && (typeof skillId !== "string" || !skillId.trim())) {
      res.status(400).json({ message: "Invalid skill" });
      return;
    }

    if (
      mastery !== undefined &&
      mastery !== null &&
      (typeof mastery !== "string" || !masteryLevels.includes(mastery))
    ) {
      res.status(400).json({ message: "Invalid mastery level" });
      return;
    }

    const cv = await updateCvSkill(res.locals.cvOwnerId, cvId, cvSkillId, {
      ...(skillId !== undefined && { skillId: skillId.trim() }),
      ...(mastery !== undefined && { mastery }),
    });

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ message: "Skill is already assigned to this CV" });
      return;
    }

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
    const cvSkillId = getParamId(req.params.skillId);

    const cv = await deleteCvSkill(res.locals.cvOwnerId, cvId, cvSkillId);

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
