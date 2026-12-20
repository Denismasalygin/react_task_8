import type { Request, Response } from "express";
import { addCvLanguage, deleteCvLanguage, updateCvLanguage } from "./cv-languages.service";

const proficiencyLevels = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const addCvLanguageController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const { languageId, proficiency } = req.body;

    if (
      typeof languageId !== "string" ||
      !languageId.trim() ||
      typeof proficiency !== "string" ||
      !proficiencyLevels.includes(proficiency)
    ) {
      res.status(400).json({
        message: "Valid language and proficiency are required",
      });
      return;
    }

    const cv = await addCvLanguage(res.locals.cvOwnerId, cvId, {
      languageId: languageId.trim(),
      proficiency,
    });

    res.status(201).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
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

export const updateCvLanguageController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const cvLanguageId = getParamId(req.params.languageId);
    const { languageId, proficiency } = req.body;

    if (languageId === undefined && proficiency === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (languageId !== undefined && (typeof languageId !== "string" || !languageId.trim())) {
      res.status(400).json({ message: "Invalid language" });
      return;
    }

    if (
      proficiency !== undefined &&
      (typeof proficiency !== "string" || !proficiencyLevels.includes(proficiency))
    ) {
      res.status(400).json({ message: "Invalid proficiency level" });
      return;
    }

    const cv = await updateCvLanguage(res.locals.cvOwnerId, cvId, cvLanguageId, {
      ...(languageId !== undefined && { languageId: languageId.trim() }),
      ...(proficiency !== undefined && { proficiency }),
    });

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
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

export const deleteCvLanguageController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const cvLanguageId = getParamId(req.params.languageId);

    const cv = await deleteCvLanguage(res.locals.cvOwnerId, cvId, cvLanguageId);

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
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
