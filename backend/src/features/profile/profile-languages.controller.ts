import { Prisma } from "@prisma/client";
import type { Request, Response } from "express";
import {
  addProfileLanguage,
  deleteProfileLanguage,
  updateProfileLanguage,
} from "./profile-languages.service";

const proficiencyLevels = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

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

export const addProfileLanguageController = async (req: Request, res: Response) => {
  try {
    const { languageId, proficiency } = req.body;
    const targetUserId = getTargetUserId(req);
    if (!targetUserId) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }

    if (typeof languageId !== "string" || !languageId.trim()) {
      res.status(400).json({ message: "Language is required" });
      return;
    }

    if (proficiency !== undefined && !proficiencyLevels.includes(proficiency)) {
      res.status(400).json({ message: "Invalid proficiency level" });
      return;
    }

    const profile = await addProfileLanguage(targetUserId, {
      languageId: languageId.trim(),
      proficiency,
    });

    res.status(201).json({ profile });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ message: "Language is already assigned to this profile" });
      return;
    }

    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    if (error instanceof Error && error.message === "LANGUAGE_NOT_FOUND") {
      res.status(404).json({ message: "Language not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfileLanguageController = async (req: Request, res: Response) => {
  try {
    const { languageId, proficiency } = req.body;
    const targetUserId = getTargetUserId(req);
    if (!targetUserId) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
    const profileLanguageId = Array.isArray(req.params.languageId)
      ? req.params.languageId[0]
      : req.params.languageId;

    if (languageId === undefined && proficiency === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (languageId !== undefined && (typeof languageId !== "string" || !languageId.trim())) {
      res.status(400).json({ message: "Invalid language" });
      return;
    }

    if (proficiency !== undefined && !proficiencyLevels.includes(proficiency)) {
      res.status(400).json({ message: "Invalid proficiency level" });
      return;
    }

    const profile = await updateProfileLanguage(targetUserId, profileLanguageId, {
      ...(languageId !== undefined && { languageId: languageId.trim() }),
      ...(proficiency !== undefined && { proficiency }),
    });

    res.status(200).json({ profile });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      res.status(409).json({ message: "Language is already assigned to this profile" });
      return;
    }

    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    if (error instanceof Error && error.message === "LANGUAGE_NOT_FOUND") {
      res.status(404).json({ message: "Language not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteProfileLanguageController = async (req: Request, res: Response) => {
  try {
    const profileLanguageId = Array.isArray(req.params.languageId)
      ? req.params.languageId[0]
      : req.params.languageId;

    const targetUserId = getTargetUserId(req);
    if (!targetUserId) {
      res.status(403).json({ message: "Forbidden" });
      return;
    }
    const profile = await deleteProfileLanguage(targetUserId, profileLanguageId);

    res.status(200).json({ profile });
  } catch (error) {
    if (error instanceof Error && error.message === "PROFILE_NOT_FOUND") {
      res.status(404).json({ message: "Profile not found" });
      return;
    }

    if (error instanceof Error && error.message === "LANGUAGE_NOT_FOUND") {
      res.status(404).json({ message: "Language not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
