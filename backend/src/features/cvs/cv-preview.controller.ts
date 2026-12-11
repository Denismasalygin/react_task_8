import type { Request, Response } from "express";
import { getCvPreview } from "./cv-preview.service";

export const getCvPreviewController = async (req: Request, res: Response) => {
  try {
    const cvId = Array.isArray(req.params.cvId) ? req.params.cvId[0] : req.params.cvId;

    const cv = await getCvPreview(req.userId!, cvId);

    res.status(200).json({ cv });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
