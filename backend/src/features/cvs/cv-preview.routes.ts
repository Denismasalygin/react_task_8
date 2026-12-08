import { Router } from "express";
import { authMiddleware } from "../../middlewares/auth.middleware";
import { getCvPreviewController } from "./cv-preview.controller";

const router = Router();

router.use(authMiddleware);

router.get("/:cvId/preview", getCvPreviewController);

export default router;
