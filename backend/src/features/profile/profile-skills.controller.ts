import { Prisma } from "@prisma/client";
import type { Request, Response } from "express";
import { addProfileSkill, deleteProfileSkill, updateProfileSkill } from "./profile-skills.service";

export const addProfileSkillController = async (req: Request, res: Response) => {
  try {
    const { skillId, mastery } = req.body;

    if (typeof skillId !== "string" || !skillId.trim()) {
      res.status(400).json({ message: "Skill is required" });
      return;
    }

    if (mastery !== undefined && typeof mastery !== "string") {
      res.status(400).json({ message: "Invalid mastery" });
      return;
    }

    const profile = await addProfileSkill(res.locals.profileUserId, {
      skillId: skillId.trim(),
      mastery,
    });

    res.status(201).json({ profile });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ message: "Skill is already assigned to this profile" });
      return;
    }

    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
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

export const updateProfileSkillController = async (req: Request, res: Response) => {
  try {
    const { skillId, mastery } = req.body;
    const profileSkillId = Array.isArray(req.params.skillId)
      ? req.params.skillId[0]
      : req.params.skillId;

    if (skillId === undefined && mastery === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (skillId !== undefined && (typeof skillId !== "string" || !skillId.trim())) {
      res.status(400).json({ message: "Invalid skill" });
      return;
    }

    if (mastery !== undefined && typeof mastery !== "string") {
      res.status(400).json({ message: "Invalid mastery" });
      return;
    }

    const profile = await updateProfileSkill(res.locals.profileUserId, profileSkillId, {
      ...(skillId !== undefined && { skillId: skillId.trim() }),
      ...(mastery !== undefined && { mastery }),
    });

    res.status(200).json({ profile });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ message: "Skill is already assigned to this profile" });
      return;
    }

    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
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

export const deleteProfileSkillController = async (req: Request, res: Response) => {
  try {
    const profileSkillId = Array.isArray(req.params.skillId)
      ? req.params.skillId[0]
      : req.params.skillId;

    const profile = await deleteProfileSkill(res.locals.profileUserId, profileSkillId);

    res.status(200).json({ profile });
  } catch (error) {
    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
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
