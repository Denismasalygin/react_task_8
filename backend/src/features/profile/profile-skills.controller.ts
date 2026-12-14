import type { Request, Response } from "express";
import { addProfileSkill, deleteProfileSkill, updateProfileSkill } from "./profile-skills.service";

const getTargetUserId = (req: Request): string | null => {
  const requestedId =
    typeof req.query.userId === "string"
      ? req.query.userId
      : typeof req.body.userId === "string"
        ? req.body.userId
        : undefined;

  if (!requestedId || requestedId === req.userId) {
    return req.userId ?? null;
  }

  if (req.userRole !== "Admin") {
    return null;
  }

  return requestedId;
};

export const addProfileSkillController = async (req: Request, res: Response) => {
  try {
    const { name, categoryId, mastery } = req.body;
    const targetUserId = getTargetUserId(req);

    if (!targetUserId) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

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

    if (mastery !== undefined && typeof mastery !== "string") {
      res.status(400).json({ message: "Invalid mastery" });
      return;
    }

    const profile = await addProfileSkill(targetUserId, {
      name: name.trim(),
      categoryId,
      mastery,
    });

    res.status(201).json({ profile });
  } catch (error) {
    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfileSkillController = async (req: Request, res: Response) => {
  try {
    const { name, categoryId, mastery } = req.body;
    const skillId = Array.isArray(req.params.skillId) ? req.params.skillId[0] : req.params.skillId;

    const targetUserId = getTargetUserId(req);

    if (!targetUserId) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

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

    if (mastery !== undefined && typeof mastery !== "string") {
      res.status(400).json({ message: "Invalid mastery" });
      return;
    }

    const profile = await updateProfileSkill(targetUserId, skillId, {
      ...(name !== undefined && { name: name.trim() }),
      ...(categoryId !== undefined && { categoryId }),
      ...(mastery !== undefined && { mastery }),
    });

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

export const deleteProfileSkillController = async (req: Request, res: Response) => {
  try {
    const skillId = Array.isArray(req.params.skillId) ? req.params.skillId[0] : req.params.skillId;

    const targetUserId = getTargetUserId(req);

    if (!targetUserId) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    const profile = await deleteProfileSkill(targetUserId, skillId);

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
