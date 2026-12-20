import { Router } from "express";

import {
  addCvProjectController,
  deleteCvProjectController,
  updateCvProjectController,
} from "./cv-projects.controller";

const router = Router({ mergeParams: true });

router.post("/", addCvProjectController);
router.patch("/:cvProjectId", updateCvProjectController);
router.delete("/:cvProjectId", deleteCvProjectController);

export default router;
