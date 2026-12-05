import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { exportCvPdfController } from "./cv-pdf.controller";

const router = Router();

router.use(authMiddleware);

router.get("/:cvId/pdf", exportCvPdfController);

export default router;
