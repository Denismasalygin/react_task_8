import type { Request, Response } from "express";
import { createLanguage, deleteLanguage, getLanguages, updateLanguage } from "./languages.service";

export const getLanguagesController = async (_req: Request, res: Response) => {
  try {
    const languages = await getLanguages();
    res.status(200).json({ languages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const createLanguageController = async (req: Request, res: Response) => {
  try {
    const { name, native_name, iso2 } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof native_name !== "string" ||
      !native_name.trim() ||
      typeof iso2 !== "string" ||
      !/^[a-z]{2}$/i.test(iso2.trim())
    ) {
      res.status(400).json({ message: "Invalid language data" });
      return;
    }

    const language = await createLanguage({
      name: name.trim(),
      native_name: native_name.trim(),
      iso2: iso2.trim().toLowerCase(),
    });

    res.status(201).json({ language });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Language code already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateLanguageController = async (req: Request, res: Response) => {
  try {
    const { name, native_name, iso2 } = req.body;
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    if (name === undefined && native_name === undefined && iso2 === undefined) {
      res.status(400).json({ message: "No fields to update" });
      return;
    }

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      res.status(400).json({ message: "Invalid language name" });
      return;
    }

    if (native_name !== undefined && (typeof native_name !== "string" || !native_name.trim())) {
      res.status(400).json({ message: "Invalid native name" });
      return;
    }

    if (iso2 !== undefined && (typeof iso2 !== "string" || !/^[a-z]{2}$/i.test(iso2.trim()))) {
      res.status(400).json({ message: "Invalid ISO code" });
      return;
    }

    const language = await updateLanguage(id, {
      ...(name !== undefined && { name: name.trim() }),
      ...(native_name !== undefined && { native_name: native_name.trim() }),
      ...(iso2 !== undefined && { iso2: iso2.trim().toLowerCase() }),
    });

    res.status(200).json({ language });
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Language not found" });
      return;
    }

    if (error instanceof Error && "code" in error && error.code === "P2002") {
      res.status(409).json({ message: "Language code already exists" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteLanguageController = async (req: Request, res: Response) => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;

    await deleteLanguage(id);
    res.status(204).send();
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2025") {
      res.status(404).json({ message: "Language not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
