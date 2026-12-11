import { Router } from "express";

import { getCvPreviewController } from "./cv-preview.controller";

const router = Router();

router.get("/:cvId", getCvPreviewController);

export default router;
