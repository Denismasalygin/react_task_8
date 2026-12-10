import { Router } from "express";

import { exportCvPdfController } from "./cv-pdf.controller";

const router = Router();

router.get("/:cvId", exportCvPdfController);

export default router;
