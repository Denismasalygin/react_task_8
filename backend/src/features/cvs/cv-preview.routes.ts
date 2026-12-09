import { Router } from "express";

import { getCvPreviewController } from "./cv-preview.controller";

const router = Router();

router.get("/:cvId/preview", getCvPreviewController);

export default router;
