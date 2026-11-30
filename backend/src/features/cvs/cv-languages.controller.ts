import type { Request, Response } from "express";
import { addCvLanguage, deleteCvLanguage, updateCvLanguage } from "./cv-languages.service";

const proficiencyLevels = ["A1", "A2", "B1", "B2", "C1", "C2", "Native"];

const getParamId = (value: string | string[]) => (Array.isArray(value) ? value[0] : value);

export const addCvLanguageController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const { name, proficiency } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof proficiency !== "string" ||
      !proficiencyLevels.includes(proficiency)
    ) {
      res.status(400).json({
        message: "Valid language name and proficiency are required",
      });
      return;
    }

    const cv = await addCvLanguage(req.userId!, cvId, {
      name: name.trim(),
      proficiency,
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

export const updateCvLanguageController = async (req: Request, res: Response) => {
  try {
    const cvId = getParamId(req.params.cvId);
    const languageId = getParamId(req.params.languageId);
    const { name, proficiency } = req.body;

    if (name === undefined && proficiency === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      res.status(400).json({ message: "Invalid language name" });
      return;
    }

    if (
      proficiency !== undefined &&
      (typeof proficiency !== "string" || !proficiencyLevels.includes(proficiency))
    ) {
      res.status(400).json({ message: "Invalid proficiency level" });
      return;
    }

    const cv = await updateCvLanguage(req.userId!, cvId, languageId, {
      ...(name !== undefined && { name: name.trim() }),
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
    const languageId = getParamId(req.params.languageId);

    const cv = await deleteCvLanguage(req.userId!, cvId, languageId);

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
