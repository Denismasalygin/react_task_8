import type { Request, Response } from "express";
import {
  addProfileLanguage,
  deleteProfileLanguage,
  updateProfileLanguage,
} from "./profile-languages.service";

const proficiencyLevels = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

export const addProfileLanguageController = async (req: Request, res: Response) => {
  try {
    const { languageId, proficiency } = req.body;

    if (typeof languageId !== "string" || !languageId.trim()) {
      res.status(400).json({ message: "Language is required" });
      return;
    }

    if (proficiency !== undefined && !proficiencyLevels.includes(proficiency)) {
      res.status(400).json({ message: "Invalid proficiency level" });
      return;
    }

    const profile = await addProfileLanguage(req.userId!, {
      languageId: languageId.trim(),
      proficiency,
    });

    res.status(201).json({ profile });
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

export const updateProfileLanguageController = async (req: Request, res: Response) => {
  try {
    const { languageId, proficiency } = req.body;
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

    const profile = await updateProfileLanguage(req.userId!, profileLanguageId, {
      ...(languageId !== undefined && { languageId: languageId.trim() }),
      ...(proficiency !== undefined && { proficiency }),
    });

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

export const deleteProfileLanguageController = async (req: Request, res: Response) => {
  try {
    const profileLanguageId = Array.isArray(req.params.languageId)
      ? req.params.languageId[0]
      : req.params.languageId;

    const profile = await deleteProfileLanguage(req.userId!, profileLanguageId);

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
