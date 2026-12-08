import type { Request, Response } from "express";
import { exportCvPdf } from "./cv-pdf.service";

export const exportCvPdfController = async (req: Request, res: Response) => {
  try {
    const cvId = Array.isArray(req.params.cvId) ? req.params.cvId[0] : req.params.cvId;

    const base64 = await exportCvPdf(req.userId!, cvId);

    res.status(200).json({ base64 });
  } catch (error) {
    if (error instanceof Error && error.message === "CV_NOT_FOUND") {
      res.status(404).json({ message: "CV not found" });
      return;
    }

    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
};
