import { Router } from "express";
import { cvEditMiddleware } from "./cv-edit.middleware";

import {
  addCvProjectController,
  deleteCvProjectController,
  updateCvProjectController,
} from "./cv-projects.controller";

const router = Router({ mergeParams: true });

router.post("/", cvEditMiddleware, addCvProjectController);
router.patch("/:cvProjectId", cvEditMiddleware, updateCvProjectController);
router.delete("/:cvProjectId", cvEditMiddleware, deleteCvProjectController);

export default router;
